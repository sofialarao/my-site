# My Dashboard - Project Brief

## What is this?
A single-page analytics dashboard showing monthly business metrics.
Think Shopify admin or a simple Google Analytics view.

## Data
Generate a fake dataset as a JSON file (src/data/metrics.json).
12 months of data (Jan-Dec 2025) each month containing:
- Revenue (dollar amount, trending updward with some variation)
- visitors (number, seasonal pattern - higher in summer)
- conversions (percentage, fluctuates between 2-5%)
- orders (number, correlates loosely with visitors)

## Layout (Vuetify)
- v-app-bar a the top with the dashboard title and a month picker
- the month picker should default to showing ALL months
- when a specific month is selected, all cards and charts filter to that month. When "All" is selected, show full year.
- Below the app bar: a row of 4 summary cards (v-card) showing the key metrics - revenue, visitors, conversions, orders
- Below the cards:  a row of 2 charts
    - left: bar chart showing monthly revenue
    - right: line chart showing visitors over time
- Below that: one full-width area chart showing conversaions trend
- Use v-container, v-row, v-col for responsive grid layout

## Interactions
- Month picker in the app bar filters EVERYTHING. Summary cards show that month's number, charts highlight or filter to that month
When "All" is selected, summary cards show yearly totals/averages and charts show all 12 months
Cards should show a small up/down arrow or color indicating change from previous month

## Style
- dark theme by default (vuetify darkk theme)
- Clean, minimal, lots of whitespace
- charts should use a cohesive color palette - not rainbow
- mobile responsive - cards stack on small screens

## Tech
- Vue 3 + TypeScript + Vuetify 3
- Chart.js via vue-chartsjs for all charts
- fake data from a local JSON file (no API calls)
- Single page - no routing for this app