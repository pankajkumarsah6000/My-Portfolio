# Zomato-Style Food Delivery Analytics Pipeline

> **Learning project:** The source repository includes a video walkthrough. Review the linked tutorial and acknowledge its role when presenting this work.

## Project Overview

This project builds a batch data pipeline and analytics layer for food-delivery-style data. It loads CSV files to Amazon S3, copies them into Snowflake, transforms them with dbt, and schedules the workflow with Apache Airflow. The repository also contains optional review-enrichment and natural-language analysis applications.

The project files currently live under [`zomato-ai-data-engineering-end-to-end-project-main/`](zomato-ai-data-engineering-end-to-end-project-main/), rather than at the repository root. This draft is intended as a new root-level `README.md`; it does not replace the existing nested README.

## Business Problem

Food-delivery operations generate data across orders, restaurants, customers, menu items, and reviews. The project models those sources into reusable tables and marts for questions such as:

- How do order volume, delivery completion, cancellations, gross merchandise value (GMV), and average order value (AOV) vary by city and date?
- How do restaurant order volume, delivered revenue, ratings, and delivery times compare?
- How does delivery time vary by city and hour?
- How do review topics and sentiment relate to ratings and flagged issues?

These are the questions the SQL models are designed to answer. This README does not claim measured business outcomes.

## Tools and Technologies

- **Data processing and modeling:** Python, Pandas, dbt, SQL
- **Storage and warehouse:** Amazon S3, Snowflake
- **Orchestration:** Apache Airflow with Docker
- **Optional applications:** Streamlit and OpenAI API for review enrichment, retrieval-augmented review search, and text-to-SQL

## Dataset Information

The existing project documentation describes four dimension CSVs (restaurants, users, food, and menu) and generated fact CSVs for orders, order items, and reviews. The source data is not committed to this repository; it is linked in the existing documentation: [dataset and project slides](https://drive.google.com/drive/folders/1FEnGWMHhHzzTUCZOw1-YnH2v3DMuM-rs?usp=sharing).

Treat this as a **Zomato-style food-delivery dataset**. The repository does not provide a data license or provenance statement that would justify describing it as an official Zomato-owned dataset.

## Data Cleaning and Preparation

The dbt staging models show the following preparation steps:

- Parse restaurant ratings, rating counts, and cost from string fields; convert placeholder ratings such as `--` to nulls.
- Extract a city value from comma-separated location fields and exclude restaurant rows with non-numeric IDs.
- Derive an `is_delivered` indicator from order status.
- Cast review fields to their intended types, exclude reviews with null comments, and join reviews to restaurant city.
- Build dimensions and fact models for downstream business marts; order and item facts use incremental dbt models.

## Analysis

The SQL marts define these analyses:

| Model | Analysis output |
|---|---|
| `mart_daily_city_revenune` | Orders, delivered orders, cancellation rate, GMV, and AOV by order date and city |
| `mart_restaurant_performance` | Orders, delivered revenue, average customer rating, and average delivery time by restaurant |
| `mart_delivery_sla` | Median (p50) and 90th-percentile (p90) delivery time by city and order hour |
| `mart_review_insights` | Review count, average sentiment score, average star rating, and flagged issue count by city, topic, and sentiment |

The first model's filename contains the spelling `revenune`; the model itself is referenced as it currently exists in the repository.

## Key Insights

The repository contains metric definitions and transformations, but it does not include a completed run with result tables or documented, dataset-backed findings. No numerical insight is claimed here. Add findings only after running the pipeline and checking the resulting data.

## Screenshots

The repository contains an architecture diagram, but no verified dashboard screenshots. The diagram is shown below; it represents the system design, not analysis results.

![Project architecture diagram](zomato-ai-data-engineering-end-to-end-project-main/docs/architecture.png)

## Results

The implementation defines a staged warehouse flow (raw, staging, and marts), reusable analytical models, and an Airflow DAG that orders data loading, dbt builds, and the optional AI review step. The repository also contains dbt test declarations. This audit did not run the cloud-dependent pipeline, so no successful build or data-quality test result is asserted.

## Run Requirements

Running the complete project requires access to the external dataset, an AWS S3 bucket and IAM role, Snowflake credentials and storage integration, Docker for Airflow, and an OpenAI API key for the optional AI layer. Supply credentials through local environment files based on the repository's example templates; do not commit real credentials.

For the existing setup commands, see the [nested project README](zomato-ai-data-engineering-end-to-end-project-main/README.md). For attribution and project context, see the [video walkthrough](https://youtu.be/kYwaNMQ3XT8).
