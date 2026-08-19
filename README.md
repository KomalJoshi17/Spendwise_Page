# SpendWise

Your money. Made understandable.

SpendWise is a premium personal-finance web application concept created for the Acdyon Technologies Frontend Challenge — Part 2: The Premium Home Page.

The project focuses on creating a polished, responsive product landing page that communicates the product value within the first few seconds while showing an actual interactive product experience.

The design intentionally avoids fabricated testimonials, fake customer numbers, fake company logos, and unsupported product claims.


## Live Demo

Live Website:
https://spendwise-page.vercel.app/

GitHub Repository:
https://github.com/KomalJoshi17/Spendwise_Page


## About SpendWise

SpendWise is designed around a simple idea:

"Make everyday spending easier to understand."

Instead of presenting users with only a list of transactions, the product concept focuses on giving users a clearer picture of their spending patterns and categories.

The landing page demonstrates this through an interactive spending dashboard placed directly inside the hero section.

The visitor can immediately see what the product does instead of only reading marketing claims.


## Key Features

### Interactive Spending Dashboard

The hero section contains a working React dashboard instead of a static screenshot.

Users can switch between:

- All
- Food
- Travel
- Bills

The dashboard updates:

- Spending amount
- Percentage/change indicator
- Seven-day spending visualization
- Category breakdown

This makes the product experience interactive from the beginning of the page.


### Product Showcase

The Product Showcase section demonstrates how SpendWise helps users understand their spending.

It combines:

- Product visualization
- Spending information
- Supporting product copy
- Insight cards
- Scroll-based animations

The section focuses on showing the product instead of simply claiming that the product is useful.


### Responsive Navigation

The navigation changes according to screen size.

On desktop, the navigation contains:

- Product
- How it works
- Features
- Get started

On mobile, the navigation collapses into a hamburger menu.

The mobile menu provides the same navigation options while keeping the header compact.


### Responsive Design

The application was specifically designed and tested for the two viewport sizes mentioned in the challenge.

Mobile:

390px

Desktop:

1440px

The layout changes from multi-column desktop sections to single-column mobile sections where appropriate.

The page also prevents horizontal scrolling.


### Motion and Micro-interactions

Motion is intentionally restrained.

The project uses Motion for:

- Hero entrance
- Dashboard entrance
- Product Showcase reveal
- CTA reveal
- Spending visualization
- Small hover interactions

The purpose of motion is to communicate hierarchy and interaction rather than simply decorate the interface.


### Feature Icons

The feature section uses Lucide React for consistent SVG-based interface icons.

The current feature categories are:

- Spending insights
- Simple tracking
- Clear patterns
- Better decisions


### Easter Egg

The page includes a hidden keyboard Easter egg as an optional bonus.

Enter:

UP UP DOWN DOWN LEFT RIGHT LEFT RIGHT

to reveal:

"You found money mode. ✨"

The Easter egg does not affect the core functionality of the application.


## Design Direction

The visual direction follows a minimal and calm personal-finance aesthetic.

The main design principles are:

- Strong typography hierarchy
- Generous spacing
- Neutral backgrounds
- Dark primary typography
- Emerald accent color
- Rounded interface elements
- Restrained shadows
- Minimal visual noise
- Purposeful motion

The interface intentionally avoids excessive gradients, animations, and decorative elements so that the product remains the focus.


## Honesty and Product Presentation

A major requirement of the Acdyon challenge is avoiding fabricated social proof.

SpendWise intentionally does not use:

- Fake testimonials
- Fake customer counts
- Fake company logos
- Fake ratings
- Fake revenue numbers
- Fake financial achievements

The dashboard uses clearly labeled illustrative data.

For example:

₹42,850

Illustrative data

This data exists only to demonstrate the product experience.

It is not presented as real customer financial information.


## Technology Stack

Frontend:
- React
- JavaScript
- JSX

Build Tool:
- Vite

Styling:
- Tailwind CSS

Animation:
- Motion

Icons:
- Lucide React

Version Control:
- Git
- GitHub

Deployment:
- Vercel


## Project Structure

spendwise-acdyon/
|
|-- public/
|
|-- src/
|   |
|   |-- components/
|   |   |
|   |   |-- CTA.jsx
|   |   |-- DashboardPreview.jsx
|   |   |-- EasterEgg.jsx
|   |   |-- FeatureSection.jsx
|   |   |-- Footer.jsx
|   |   |-- Hero.jsx
|   |   |-- Navbar.jsx
|   |   |-- ProductShowcase.jsx
|   |
|   |-- App.jsx
|   |-- index.css
|   |-- main.jsx
|
|-- .gitignore
|-- DECISIONS.md
|-- README.md
|-- index.html
|-- package.json
|-- package-lock.json
|-- vite.config.js


## Component Architecture

The application is divided into focused React components.

App
|
|-- Navbar
|
|-- Hero
|   |
|   |-- DashboardPreview
|
|-- ProductShowcase
|
|-- FeatureSection
|
|-- CTA
|
|-- Footer
|
|-- EasterEgg


### Navbar.jsx

Responsible for:

- Desktop navigation
- Mobile navigation
- Mobile menu state
- Navigation links
- Get started CTA


### Hero.jsx

Responsible for:

- Main value proposition
- Primary CTA
- Secondary CTA
- Product preview label
- Dashboard positioning
- Hero entrance animation


### DashboardPreview.jsx

Responsible for:

- Dashboard state
- Category selection
- Spending data
- Seven-day visualization
- Category breakdown


### ProductShowcase.jsx

Responsible for:

- Product explanation
- Dashboard showcase
- Supporting insight cards
- Scroll-based animations


### FeatureSection.jsx

Responsible for:

- Product feature presentation
- Lucide React icons
- Feature cards
- Hover interactions


### CTA.jsx

Responsible for:

- Final conversion section
- Primary call-to-action
- Supporting product copy
- Motion-based entrance


### Footer.jsx

Responsible for:

- Product branding
- Navigation
- Challenge attribution


### EasterEgg.jsx

Responsible for:

- Keyboard sequence detection
- Hidden bonus interaction
- Event listener cleanup


## Dashboard Implementation

The dashboard currently uses local illustrative data.

The data is organized by category:

all
food
travel
bills

React state controls the currently selected category.

The selected category determines which amount, chart values, and category breakdown are displayed.

This keeps the implementation simple and avoids unnecessary state-management dependencies.


## Why Illustrative Data?

The dashboard uses illustrative data because the challenge is focused on frontend product design and interaction.

The project does not claim to have access to real financial information.

The data is clearly labeled as illustrative so that the interface demonstrates the product without making unsupported claims.

In a production application, this data layer could be replaced by data received from a backend API.


## Responsive Strategy

The challenge requires the website to work at both 390px and 1440px.

### Mobile — 390px

The mobile layout includes:

- Collapsed navigation
- Hamburger menu
- Single-column hero
- Responsive typography
- Full-width CTA buttons
- Responsive dashboard
- Vertically stacked feature cards
- Horizontally scrollable dashboard category controls when necessary
- No horizontal page scrolling


### Desktop — 1440px

The desktop layout includes:

- Full navigation
- Two-column hero
- Larger dashboard preview
- Multi-column product sections
- Two-column feature grid
- Larger spacing and typography


## Accessibility

The implementation includes basic accessibility considerations:

- Semantic HTML
- Navigation landmarks
- Native buttons for interactive controls
- Accessible mobile menu state
- aria-label for the mobile menu button
- aria-expanded for menu state
- Decorative icons marked with aria-hidden
- Keyboard-accessible navigation
- Native anchor links

A production version would benefit from a complete accessibility audit and automated accessibility testing.


## Performance and Dependency Decisions

The project intentionally avoids unnecessary dependencies.

The dashboard visualization is implemented using React and CSS instead of a complete charting library because the required visualization is simple.

Motion is used selectively for purposeful transitions.

Lucide React is used for consistent SVG-based interface icons.

This keeps the implementation relatively lightweight while still providing:

- Interactive UI
- Responsive layouts
- Motion
- Consistent iconography


## AI Usage

AI tools were used during development as implementation assistance.

They were used for:

- UI brainstorming
- Product structure suggestions
- Component implementation assistance
- Debugging
- Responsive-layout suggestions
- Code iteration
- Documentation drafting

AI-generated suggestions were personally reviewed rather than being submitted without verification.

The implementation was tested locally and reviewed across:

- Dashboard interactions
- Navigation
- Mobile responsiveness
- 390px viewport
- 1440px viewport
- Motion behavior
- Horizontal overflow
- Component structure

Final visual, product, and engineering decisions were made based on the requirements of the Acdyon Technologies challenge.

Additional engineering decisions are documented in DECISIONS.md.


## Local Development

### Prerequisites

Make sure Node.js and npm are installed.

Check the installed versions:

node --version

npm --version


### Installation

Clone the repository:

git clone YOUR_GITHUB_REPOSITORY_URL

Navigate into the project:

cd spendwise-acdyon

Install dependencies:

npm install


### Run Development Server

Start the Vite development server:

npm run dev

The application will normally be available at:

http://localhost:5173


## Production Build

Create a production build:

npm run build

Preview the production build:

npm run preview


## Deployment

The project is designed to be deployed using Vercel.

Deployment flow:

GitHub Repository
        |
        v
      Vercel
        |
        v
   npm run build
        |
        v
 Production Build
        |
        v
   Live Website

After deployment, the production website should be tested again at both:

390px

and:

1440px

to ensure the production build behaves correctly.


## Future Improvements

With additional development time, the product could be extended with:

- User authentication
- Backend API
- Real transaction data
- Persistent user accounts
- Transaction search
- Custom date ranges
- Budget management
- Monthly spending comparisons
- Real analytics
- Data export
- Loading states
- Error states
- Automated unit tests
- End-to-end testing
- Visual regression testing
- Full accessibility audit


## Engineering Decisions

The project's major engineering decisions are documented in:

DECISIONS.md

The document covers:

- Product and design direction
- Interaction decisions
- Responsive strategy
- Time-limit trade-offs
- AI usage and verification


## Acdyon Technologies Challenge

Challenge:

Acdyon Technologies Frontend Challenge

Selected Track:

Part 2 — The Premium Home Page

Project:

SpendWise


## Submission

Live Website:
https://spendwise-page.vercel.app/

GitHub Repository:
https://github.com/KomalJoshi17/Spendwise_Page 


## License

This project was created as a frontend challenge submission for Acdyon Technologies.

SpendWise is a product concept created specifically for this challenge.