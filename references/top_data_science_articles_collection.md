# Lights, Camera, Prediction: Forecasting Cinema Audiences with Machine Learning
### A Machine Learning Challenge Hosted by IIT Madras

Predicting how many people will walk into a cinema on any given day might sound simple, but for theatre operators, it's a high-stakes decision. Show scheduling, staffing, pricing, and marketing all depend on these forecasts.

This was the central task of the IIT Madras Cinema Audience Forecasting Challenge, a three-month Kaggle competition where participants had to predict daily audience counts across hundreds of theatres. What followed for me was a fascinating mix of time-series analysis, feature engineering, experimentation, and model tuning ultimately securing a Rank of 17 out of 2,632 participants.

This article walks through how I approached the challenge, the insights I uncovered, and what ultimately worked.

#### The Problem Statement
The goal was simple: Use historical data from given 8 csv files to predict the daily audience count for each BookNow theatre.

Each prediction corresponded to a unique combination of:
* `book_theater_id`
* `show_date`

With 826 theatres and over a year of data, the task resembled a multi-theatre time-series forecasting problem, influenced by weekly seasonality, recency behaviour, and platform expansion.

#### Dataset Description
The dataset combined information from two major systems in the cinema ecosystem:
* **BookNow** — an online platform where people book tickets in advance
* **CinePOS** — the on-site ticketing system used inside theatres

Along with booking logs, we were provided with:
* daily actual audience counts
* theatre metadata (type, area, location)
* a mapping between BookNow and CinePOS theatres
* calendar information such as day of week
* sample submission file for the final predictions

Overall, the dataset brought together online behavior, offline sales, and temporal patterns, giving us a rich base to explore how different factors shape movie attendance.

#### Exploratory Data Analysis
After loading all CSVs into dataframes, I individually cleaned each csv file and explored the data to understand the underlying time-series patterns.

Four quick visualizations revealed the full story:

##### 1. A Sudden Structural Shift
The total daily audience (Jan 2023–Feb 2024) showed:
* A stable phase until June 2023 with clear weekday–weekend cycles
* A sharp jump from July 2023 onward, where daily footfall almost doubled
* A notable dip in Jan 2024 (likely seasonal or operational)

This indicated a structural break rather than natural growth.

##### 2. Top Theatres Didn't Drive the Surge
When I looked at the monthly audience of the top 5 theatres:
* Their contribution stayed stable before July
* After July, their relative share dropped sharply

Meaning: the overall jump wasn't due to big theatres improving.

##### 3. Expansion Was the Real Reason
The theatre distribution solved the mystery:
* Total theatres: 826
* Newly added after July: 510 ($\approx 62\%$)

The platform expanded massively, shifting the entire audience baseline.

##### 4. Weekly Patterns Remain Highly Predictable
A weekday-wise audience chart showed a very clear behavioural pattern:
* **Lowest:** Tuesday
* **Mid-level:** Wednesday & Thursday
* **High:** Monday & Friday
* **Peak:** Saturday and Sunday, dominating total weekly attendance

The trendline rises steadily toward the weekend, reflecting work–leisure cycles. This consistent weekly seasonality is crucial for forecasting.

**Key Insight:**
The post-July spike is supply-driven (more theatres), not demand-driven. But the weekly seasonality remains intact, making audience behaviour still predictable.

#### Merging the Dataframes (& Why I Used Only 3 Out of 7 CSVs)
After completing the EDA, the next step was to bring all the data sources together. The original dataset contained 7 CSV files (one submission format file excluded), but many of them had:
* extremely high missing values (latitude, longitude, area details, etc.)
* attributes that, even after imputation and feature engineering, added little to no predictive value
* fields that increased noise and actually reduced model performance in experiments

I tried multiple approaches — mean/median imputation, KNN imputation, target encoding — but none of these columns improved the model meaningfully. In fact, most experiments showed better generalization when these noisy columns were removed altogether.

So after several iterations, I focused on the three CSVs that consistently contributed useful signals:
* `booknow_visits` — historical daily audience counts
* `booknow_booking_daily` — booking trends on “BookNow”
* `date_info` — calendar-based features (day of week, month, etc.)

These three formed the core of my modeling pipeline and contained all the features required for a clean time-series forecasting setup. Since `booknow_visits` held the target, I merged everything into this file to build a single modelling-ready dataframe.

##### Why Left Joins?
At every step, I used a left join with `booknow_visits` as the base, because:
* every training sample must retain its `audience_count`
* booking or calendar data may be missing for some theatres or dates
* dropping rows (via inner join) would remove valid target values

A left join ensured that I preserved all visit records while attaching whatever auxiliary information existed.

Below is the final merge pipeline I used to create a unified dataset:

```python
import pandas as pd

# After all three DataFrames are already loaded and clean:
# booknow_visits, booknow_booking_daily, date_info

# --- Step 1: Merge visits with booking data ---
master_df = booknow_visits.merge(
    booknow_booking_daily,
    on=["book_theater_id", "show_date"],
    how="left" # keep all visit records even if booking missing
)

# --- Step 2: Merge with date_info ---
master_df = master_df.merge(
    date_info,
    on="show_date",
    how="left"
)

# Sort by theater and date
master_df = master_df.sort_values(['book_theater_id', 'show_date']).reset_index(drop=True)
```

#### Feature Engineering
With a clean merged dataset in place, the next step was to craft features that help the model understand seasonality, recency effects, and theatre-specific patterns. Since this is a multi-theatre time-series problem, most of the useful signal comes from when a show happens and what recently happened at the same theatre.

Here's what I engineered:

##### 1. Calendar-Based Features
To capture natural time cycles:

```python
df['month'] = df['show_date'].dt.month
df['week_of_year'] = df['show_date'].dt.isocalendar().week.astype(int)
df['is_weekend'] = df['day_of_week'].isin(['Saturday', 'Sunday']).astype(int)
```

These features help the model learn:
* monthly viewing trends
* weekly seasonal patterns
* the sharp weekend uplift observed during EDA

##### 2. Lag Features (The Heart of Any Time-Series Model)
Audiences tend to follow momentum — yesterday's turnout and last week's turnout strongly influence today's. So I created theatre-wise lag features:

```python
df["lag_1"] = df.groupby("book_theater_id")["audience_count"].shift(1)
df["lag_7"] = df.groupby("book_theater_id")["audience_count"].shift(7)
df["lag_14"] = df.groupby("book_theater_id")["audience_count"].shift(14)
```

These capture:
* immediate audience patterns (lag 1)
* weekly seasonality (lag 7)
* bi-weekly cycles (lag 14)

##### 3. Rolling Statistics (Smoothing Out Noise)
To help the model see broader trends beyond single-day fluctuations, I added rolling averages:

```python
df["rolling_mean_7"] = df.groupby("book_theater_id")["audience_count"]\
    .transform(lambda x: x.rolling(7, min_periods=1).mean())
df["rolling_mean_14"] = df.groupby("book_theater_id")["audience_count"]\
    .transform(lambda x: x.rolling(14, min_periods=1).mean())
```

These features help capture:
* short-term (7-day) theatre momentum
* longer-term (14-day) audience trends

##### Why These Features?
Because the data showed:
* strong weekly seasonality
* theatre-specific audience behaviour
* smooth upward trends after July, best captured through rolling means
* predictable recency effects, where yesterday and last week matter

These engineered features gave the model the right context for forecasting while keeping it lightweight and fast — ideal for tree-based models like XGBoost or LightGBM.

#### Post-Merge Cleaning & Preprocessing
With all features engineered, the next step was to prepare the dataset for modelling. Since this was a time-series problem spread across 826 theatres, the preprocessing focused on handling missing lag values, scaling only where necessary, and encoding high-cardinality categorical features efficiently.

##### 1. Handling Missing Lag Values
Lag features naturally produce `NaN` for the first few days of each theatre. Since tree-based models can handle simple numeric placeholders, I filled these with zeros:

```python
df["lag_1"] = df["lag_1"].fillna(0)
df["lag_7"] = df["lag_7"].fillna(0)
df["lag_14"] = df["lag_14"].fillna(0)
```

This preserves all rows without distorting trends.

##### 2. Scaling (Only for Linear Models)
Tree-based models like XGBoost, RandomForest, and LightGBM do not require scaling. But for experimentation with linear models, I scaled only the recency-based features (lags and rolling means):

```python
from sklearn.preprocessing import StandardScaler

numerical_cols = [
    'lag_1', 'lag_7', 'lag_14',
    'rolling_mean_7', 'rolling_mean_14'
]
scaler = StandardScaler()
df[numerical_cols] = scaler.fit_transform(df[numerical_cols])
```

This kept the preprocessing lightweight while making the data compatible with linear baselines.

##### 3. Encoding High-Cardinality Theatre IDs
`book_theater_id` has 826 unique categories, which is too large for one-hot encoding. Tree-based models work well with label-encoded categories (as they can natively handle label encoded categories & do not assume ordinal relationships among label-encoded values), so I used `LabelEncoder`:

```python
from sklearn.preprocessing import LabelEncoder

le = LabelEncoder()
df['book_theater_id_encoded'] = le.fit_transform(df['book_theater_id'])
df['day_of_week'] = le.fit_transform(df['day_of_week'])
```

This preserves uniqueness without introducing artificial ordinality.

**Final DataFrame Shape:** `(213,871 rows × 12 columns)`

#### Model Implementation
To evaluate different forecasting approaches, I followed a time-based train–validation split, ensuring that the model only learned from past data and predicted the future (a crucial step in all time-series-like problems).

##### 1. Train–Validation Split

```python
train_df = df[df['show_date'] < '2024-01-01']
val_df = df[df['show_date'] >= '2024-01-01']

target_col = "audience_count"
drop_cols = ["book_theater_id", "show_date", target_col]

X_train = train_df.drop(columns=drop_cols)
y_train = train_df[target_col]

X_val = val_df.drop(columns=drop_cols)
y_val = val_df[target_col]
```

This resulted in:
* 174,360 rows for training
* 39,511 rows for validation

These ranges aligned well with the competition timeline: the submission dataset contained shows from March 1, 2024 to April 22, 2024, covering 827 unique theaters, while the historical dataset (used for model training) spanned a much longer window from January 1, 2023 to February 28, 2024.

Combining this temporal structure with engineered features allowed the models to generalize realistically to unseen months.

##### 2. Model Usage and Evaluation Metrics
I benchmarked a mix of linear, distance-based, ensemble, and boosting models. For every model, I computed:
* Train RMSE & Validation RMSE $\rightarrow$ to detect overfitting
* Train $R^2$ & Validation $R^2$ $\rightarrow$ to measure goodness-of-fit

##### 4. Observations: Overfitting vs Underfitting
Comparing the train–validation RMSE and $R^2$ (along with the visual plots) gives a clear picture of how each model behaves.

Gradient Boosting shows the most balanced performance, its train and validation curves stay closely aligned, indicating strong generalization with minimal overfitting.

Linear Regression and Ridge Regression display the closest train–validation scores overall, but their moderate $R^2$ values suggest slight underfitting due to limited model complexity.

In contrast, Random Forest clearly overfits the data, with a very low training error and a much higher validation error, which is evident from the sharp divergence in the plotted curves.

XGBoost and LightGBM sit in the middle: both show mild underfitting, with LightGBM performing slightly better and offering more stable validation metrics.

Finally, KNN appears the most unstable, showing higher validation errors and inconsistent behavior across the plots, likely due to the dataset's noise and high-variance patterns.

#### Hyperparameter Tuning
Once the baseline comparison was complete, I focused on improving the top performers. Using `RandomizedSearchCV`, I tuned the two most promising models, Gradient Boosting and LightGBM, to explore a wide range of parameters without excessive computation.

#### Final Model Ranking (by $R^2$ Score)
Across all experiments, the models ranked as follows:
1. Gradient Boosting (Tuned) — Best overall
2. Gradient Boosting (Baseline)
3. LightGBM (Baseline)
4. LightGBM (Tuned)
5. XGBoost
6. Random Forest

The tuned Gradient Boosting model consistently delivered the strongest generalization and became the final choice for deployment.

After selecting the winner, I retrained the model on the entire historical dataset (train + validation window) to maximize learning. The same preprocessing pipeline was then applied to the test timeline to generate the final submission file used in the competition.

#### RESULTS!
**FINAL RANK: 17/2,632**

This pipeline helped me comfortably cross the required cutoff (Test $R^2: 0.30$). Since it was a 3-month leaderboard tournament, I kept iterating with ARIMA, stacking, ensemble blends, outlier clipping and a few rule-based refinements. These incremental boosts eventually pushed my public score high enough to finish at Rank 17 out of 2,632 participants.

#### A Personal Milestone
This project also marks the fourth and final capstone project of both of my data science diplomas, a milestone that feels both surreal and deeply rewarding.

If you're learning data science, here's my honest takeaway:
Keep experimenting, keep building, and don't be afraid of messy datasets. Every challenge, every failure, and every notebook version teaches you something essential.

#### Full Code and Resources
The complete codebase — including the baseline notebook, the highest-scoring notebook, and all relevant datasets, is available in the GitHub repository:
* `https://github.com/pragyatripathii19/Cinema-Audience-Forecasting-challenge--IITM-Sept-25`

Thank you so much for reading!

---

# From Student to Data Scientist: How I Helped a Business Make Data-Driven Decisions
### A real-world case study showcasing how I turned raw data into insights that shaped a company's strategy.

For my IITM BS Degree project for Business Data Management course, we were given an exciting challenge: step into the real world, find a business, sit down with them, and truly listen to the problems they were facing. But our mission didn't stop there — we had to collect their business data, dive deep into it like real data analysts, and uncover insights that could genuinely help them grow and improve.

It felt less like a classroom assignment and more like stepping into the shoes of a problem-solver using the power of data to make a real difference.

Of course, the journey wasn't smooth. Many businesses were understandably hesitant — after all, why would a company hand over their data to a bachelor's student? After facing a series of rejections and moments of doubt, and with immense support from the IITM BS team, I finally found a company willing to collaborate: **VP Fire System Private Limited**.

VP is a B2B provider of fire and security solutions. They offer both products and services to their clients and are relatively new entrants to the industry.

#### The 3 Key Business Challenges
Once I got access to the company's raw sales and purchase data (three months' worth, straight from their internal Excel-based accounting system), I sat down with the founder to understand what was holding the business back. Through those discussions and initial data exploration, three major problems stood out:

##### 1. Seasonal Demand Forecasting
Seasonal demand spikes — especially during holidays like Diwali — often caught the company off guard. Shortages in manpower and inventory led to missed sales opportunities during peak periods.

##### 2. Lack of Customer Base Understanding
With no structured view of their customer base, VP Fire System couldn't segment or target customers effectively. Their marketing and sales strategies were largely one-size-fits-all.

##### 3. Low Market Visibility
Despite having strong offerings, they struggled to stand out in a market dominated by giants like Siemens and Honeywell. Especially in high-value segments like hotels and hospitals, they lacked presence and recognition.

#### My Approach
Once I had the raw data, my first task was to make sense of it and structure it into something meaningful. Here's how I approached the problem step by step:

##### 1. Data Collection & Cleaning
* **Duration of Data:** October — December 2024 (3 months)
* **Source:** Internal Excel-based accounting system
* **Volume:** 249 sales entries and 90 purchase records

**Steps Taken:**
* Standardized date formats and buyer names
* Created clear columns for transaction type and units
* Filled missing transaction days with zero sales (to avoid bias in forecasting)
* Aggregated daily sales for time-series analysis

##### 2. Customer Segmentation
Applied RFM (Recency, Frequency, Monetary) analysis to score clients. Used K-Means clustering to divide customers into three meaningful groups:
* **VIP Clients ($35\%$)** — high-frequency, high-value buyers
* **Mid-Value Clients ($50\%$)** — stable buyers with potential to grow
* **Low-Value Clients ($15\%$)** — disengaged or at-risk customers

This allowed the business to finally see who their best clients are and plan targeted marketing accordingly.

##### 3. Forecasting Seasonal Demand
* Built a SARIMA model $(1,1,2)(1,0,1)[7]$ to forecast short-term sales
* Discovered strong weekly seasonality in sales
* Model performance: $\text{AIC} = 520.94$, $\text{MAE} = \text{₹}1.13\text{L}$
* While it couldn't fully predict irregular festive surges, it gave reliable rolling forecasts that can guide inventory and workforce planning

##### 4. Market Visibility Analysis
* Identified that revenue was concentrated in a handful of top-selling products like smoke detectors, control modules, cables, and relay modules
* Found that services (installation, maintenance, labor) were underperforming despite being high-margin opportunities
* Highlighted missed potential in untapped sectors such as hospitality and healthcare
* Recommended broadening marketing focus beyond top sellers and using digital outreach (SEO, ads, email campaigns) to strengthen presence

#### Results & Impact

##### 1. Customer Segmentation
* Helped the company understand who their best customers are
* Proposed loyalty rewards for VIPs, win-back campaigns for dormant clients, and CRM integration of clusters

##### 2. Forecasting Insights
* Enabled weekly demand planning
* Helped the business plan inventory stocking and manpower scheduling ahead of festive spikes

##### 3. Market Visibility Recommendations
* Suggested targeted marketing campaigns for underperforming services
* Proposed digital outreach (SEO, ads, email campaigns) to gain presence in hotels and hospitals
* Broader product-specific promotions to diversify revenue streams

**Expected Business Outcomes:**
* Increased customer retention and satisfaction
* Improved workforce and inventory planning
* Greater brand reach and sales diversity

#### Key Takeaways (for Students & Aspiring Analysts)
This project taught me lessons that go beyond coding and data analysis — and I'd like to share them especially for students who will be taking up similar projects:

* **Make the most of what you have:** I often felt my insights weren't “accurate enough” or “interesting enough” because the company only gave me three months of data. That led to delay my project, waiting for the “perfect” analysis. But in reality, business problems rarely come with perfect data — what matters is how creatively and practically you use what's available.
* **Communication > Complexity:** Even if your models aren't highly sophisticated, the way you communicate insights and tie them back to the company's real challenges is what makes you valuable. Your presentation and storytelling skills will carry as much weight as your technical skills.
* **Don't hesitate to ask for help — but first help yourself:** Dig deep into the problem, try multiple approaches, and only then reach out to mentors, peers, or professors. This not only sharpens your problem-solving ability but also shows initiative.
* **Closest to real-world experience:** This project is probably the closest you'll get to being a data analyst or data scientist without an internship. You'll deal with messy data, unclear business needs, and the pressure to deliver value — and that's exactly what makes it a game-changer for your growth.

If you're about to start your BDM project (or a similar capstone), embrace the struggle — it's where the real learning happens.

#### Recognition
Out of 700+ submissions, this project was selected among the Top 9 projects and awarded the Best Capstone Project Award at IIT Madras (IITM BS Degree Programme).

In addition, the work received public recognition from IIT Madras faculty on LinkedIn, appreciating the project's real-world impact, depth of analysis, and business relevance.

#### Explore the Full Project
All reports and code are available here: `https://github.com/pragyatripathii19/BusinessDataManagementProject_IITM`

And yes, if you're reading this and have doubts about business data projects, drop your questions in the comments — I'll be happy to guide you! :)

Thank you for reading!

---

# Sentiment Classification: Why Classic Models Still Matter
### A Comparative Look at Classic and Modern Approaches to Sentiment Classification

In an era dominated by Transformers and deep neural networks, it's tempting to believe that traditional machine learning models have taken the backseat in NLP. But after running a series of experiments on sentiment classification using both classic and modern models, I found that this assumption doesn't always hold up.

In fact, simpler models like Logistic Regression, ExtraTreesClassifier, Random Forest and Support Vector Classifier (SVC) are not only holding their ground — they're winning in many cases.

#### The Problem Space
This study focuses on sentiment classification using two real-world, imbalanced multiclass datasets. The first is the **Twitter Sentiment Dataset (Kaggle, 2021)**, containing over 70,000 labeled tweets categorized as positive, negative, or neutral. The second is the **McDonald's Store Reviews Dataset (Kaggle, 2023)**, comprising 33,000+ customer reviews with ratings from 1 to 5. The objective is to evaluate the performance of traditional machine learning models, deep learning models, and transformer-based approaches in accurately classifying sentiment across both datasets.

#### Performance Overview

##### Twitter Dataset — Key Observations:
* Extra Trees and Random Forest achieved the highest accuracy ($0.974$ and $0.972$ respectively), closely followed by DistilBERT ($0.971$).
* Transformer models (DistilBERT and RoBERTa) performed competitively, with only slight differences in accuracy compared to the top-performing traditional models.
* Deep learning (LSTM) performed reasonably well but lagged behind ensemble methods and transformers.

##### McDonald's Dataset — Key Observations:
* Traditional machine learning models (SVC and Passive Aggressive Classifier) achieved the highest accuracy ($0.93$ and $0.92$, respectively), outperforming both LSTM and transformer based models.
* DistilBERT and RoBERTa underperformed on this dataset, indicating that domain-specific characteristics of customer reviews may favor simpler models with effective feature extraction techniques.
* LSTM achieved moderate performance but did not surpass traditional models in this context.

#### Why Are Classic Models Still So Effective?
Despite the rise of deep learning and transformer models, traditional machine learning algorithms continue to perform exceptionally well, especially in tasks like sentiment classification. For both the Twitter Sentiment and McDonald's Reviews datasets, models such as Random Forest, Support Vector Classifier, and Passive Aggressive Classifier showed strong results. These models excel at handling structured text, as seen in the concise and clear nature of tweets and the domain-specific language in customer reviews.

One key advantage of traditional machine learning algorithms is their efficiency. While deep learning models and transformers like LSTM and DistilBERT achieve high accuracy, they require significantly more computational resources, including longer training times, greater memory usage, and access to larger datasets.

In contrast, traditional models can deliver competitive results with less computational overhead, making them a more practical choice when resources are limited.

#### The Bottom Line
Before you reach for BERT or RoBERTa, pause. For many practical NLP tasks like sentiment classification — especially with medium sized structured datasets or domain-specific data — traditional models might just be your best bet.

They're quick to train, easy to deploy, and surprisingly accurate.

Sometimes, the old school is still the smartest choice.

---

# What They Don’t Tell You About Your First Data Science Job
### On ownership, ambiguity, and finding your voice in industry

A little over a month ago, on January 19, 2026 to be exact, I started my first job as a Data Scientist. Out of 159 selected candidates across roles such as Software Development Engineer, Technical Analyst, and Data Scientist, only 10 were hired as Data Scientists. I was the only woman among them.

The transition still feels surreal at times. I occasionally think back to sitting outside interview rooms, rehearsing answers in my head, wondering if I would be good enough. Now I am on the other side of that door, working on real problem statements, contributing to deliverables, and making decisions that affect actual systems.

For years, I did what most aspiring data scientists do. I built projects. Learned algorithms. Tuned models. Focused on improving accuracy metrics. I assumed technical depth would be the defining factor in my job.

Within the first few weeks, I realized something important.

The real job was not what I expected.
Not harder. Just different.

Here is what nobody really tells you about your first data science job.

#### 1. The Real Challenge Is Defining the Problem, Not Building the Model
Across multiple projects and inductions, one pattern became clear: clarity matters more than code.

In college, problem statements are clean. Objectives are explicit. Datasets are curated for learning. In the real world, ambiguity is normal. Success metrics may be loosely defined. Stakeholders may not fully agree on what “good” looks like. Constraints surface only after you begin.

You are not handed a perfectly packaged dataset and told exactly what to predict. You are handed context, expectations, and partial information. You are expected to shape the problem before solving it.

The instinct, especially when you enjoy building, is to start modeling immediately. It feels productive. It feels technical. It feels like progress.

It is often premature.

The most valuable work sometimes happens before a single line of modeling code is written. Understanding why the problem matters, what trade-offs are acceptable, who will use the output, and what decisions it will influence can save weeks of misplaced effort.

Building the wrong solution is far more expensive than building a simple one. In industry, impact outweighs elegance.

#### 2. Simpler Is Usually Better
One of the first consistent pieces of advice we received was straightforward: “if there are two ways to solve a problem, choose the simpler one.”

It sounds obvious. It is not.

After years of studying advanced models and implementing complex architectures, simplicity can feel underwhelming. There is a subtle urge to prove that you belong by building something sophisticated.

But production systems value reliability, interpretability, and maintainability. A clean, well-understood approach that works consistently is often more valuable than a fragile pipeline that looks impressive in a presentation.

Overengineering rarely comes from arrogance. It comes from enthusiasm and ambition. You want to apply everything you have learned. You want to build the best possible solution.

The discipline lies in recognizing when “best” means practical, not complex.

#### 3. If You Can't Explain It, You Don't Own It
I had heard many times that communication is important. It sounded like standard corporate advice.

That changed during a two-week sprint with the Foreign Exchange team. The stakeholders were senior, the expectations were high, and the timeline was tight. The problem statement seemed ambitious for the time we had.

We explored multiple approaches. Some failed under constraints we had underestimated. Others worked in isolation but broke down when aligned with broader requirements.

The difficult part was not the failure itself. It was explaining it clearly.

In meetings, I had to articulate what assumption had broken, what trade-off we were introducing, and why a particular direction was no longer viable. That required understanding the logic deeply enough to defend it or abandon it without hesitation.

The sprint gradually shifted from trying to build the smartest possible solution to defining the most viable one. We narrowed scope, identified constraints early, and focused on delivering a minimal but defensible version. When it came time to present to the London team, the technical implementation was only part of the discussion. The real scrutiny was on reasoning.

* Why this approach?
* What risks remain?
* How scalable is it?

In that moment, technical ability was assumed. What mattered was clarity and ownership.

Your technical skills might get you hired. Your ability to explain uncertainty and defend trade-offs is what builds trust.

#### 4. The Role Is Broader Than You Think
I knew before joining that data science was not just about coding. I understood it involved communication and stakeholder interaction. Experiencing the breadth of the role, however, was different.

You are not simply executing a predefined specification. You are expected to think about what should be built in the first place. That requires product thinking and an understanding of what users actually need. It requires research skills when the domain is unfamiliar. It requires business awareness to ensure solutions align with real objectives rather than technical curiosity.

In my experience, the scope extended further. There were moments when data scientists contributed to broader AI initiatives beyond traditional modeling tasks. At times, development work surfaced. Collaboration with engineering teams meant understanding systems beyond notebooks. Flexibility was not optional.

Flexibility also means knowing when to ask for help. Recognizing limits and collaborating effectively is far more valuable than forcing independence for the sake of pride.

The role is not neatly boxed. It shifts with the project, the team, and the problem. Adjusting to that fluidity is part of the job.

#### 5. You Have to Get Comfortable Not Knowing
One early realization was how much everyone knew, including people outside data science.

Engineers discussed model behavior comfortably. Product teams referenced AI capabilities in detail. Stakeholders were aware of tools and emerging trends. The field moves quickly enough that knowledge is distributed widely.

It was impressive and slightly intimidating.

In academia, mastering a few algorithms and building solid projects can place you ahead. In industry, what feels advanced today may become standard tomorrow. New tools emerge, frameworks evolve, and best practices shift.

You are not expected to master everything. That would be unrealistic.

You are expected to stay aware. To know what exists. To recognize when a different approach may be more suitable. To learn and implement responsibly when needed.

There were moments when I had to explore tools I had never used before because the project required it. The expectation was not perfection. It was adaptability.

In a fast-moving field, curiosity is not a bonus trait.
It is part of the job description.

#### 6. It Is Easier to Stand Out Than You Think
This was one of the most reassuring realizations.

When I joined, being the only woman in my group made me more conscious of how I showed up. I paid attention to how I spoke in meetings and how prepared I was when presenting ideas.

Over time, I noticed something more important. Standing out had less to do with being the smartest person in the room and more to do with consistency.

* Preparing thoroughly before discussions.
* Asking thoughtful questions.
* Documenting decisions clearly.
* Reaching out early when blocked.
* Following through without reminders.
* Showing genuine interest in solving the problem rather than just completing a task.

Many people are technically capable. Fewer are consistently proactive and dependable. Those qualities create visibility faster than exceptional brilliance.

You do not need to be extraordinary to stand out.
You need to be reliable, curious, and intentional.

A month ago, getting the job felt like a milestone. Now I understand it was simply the beginning of a different kind of learning.

The shift from student to practitioner is not about knowing more algorithms. It is about thinking more clearly, communicating more precisely, and taking ownership of decisions that extend beyond code.

Sitting outside interview rooms, I wondered whether I would be capable enough.
Working inside them now, I realize the real growth begins after you get in.