# SpendWise — Engineering Decisions

## 1. Product and design approach

I chose to build SpendWise as a premium personal-finance landing page rather than a generic marketing page. The main design decision was to show the product early instead of relying on testimonials, fake statistics, or unsupported claims.

The hero communicates one clear value proposition: "Your money. Made understandable." Alongside it, I placed an interactive spending dashboard so the visitor can immediately see what the product does.

I chose a restrained visual system: neutral backgrounds, dark typography, emerald accents, rounded cards, and generous spacing. This was intended to make the interface feel calm and trustworthy, which is appropriate for a personal-finance product.

## 2. Interaction and implementation decisions

The dashboard is implemented with React state rather than a full charting library. Users can switch between All, Food, Travel, and Bills, and the displayed amount, chart, and category breakdown update accordingly.

I intentionally used a lightweight custom seven-day bar visualization because the product only needs a small illustrative visualization. Adding a full charting library would increase complexity without providing significant value for this scope.

Motion is used selectively for product-section reveals, dashboard entrance, CTA elements, and small hover interactions. I avoided excessive animation because motion should communicate hierarchy and interaction rather than become the focus of the page.

Lucide React is used for feature icons to maintain a consistent icon style without manually maintaining multiple SVG paths.

## 3. Responsive strategy

The page was designed around two explicit target sizes from the challenge: 390px mobile and 1440px desktop.

The desktop layout uses a two-column hero with the product dashboard beside the main value proposition. On smaller screens, the layout becomes a single column, navigation collapses into a mobile menu, buttons become full-width, and dashboard controls can scroll within their own container when necessary.

I also explicitly disabled horizontal page overflow and used `min-w-0`/responsive width constraints on major components to prevent content from extending outside the viewport.

## 4. Trade-off under the time limit

The dashboard currently uses illustrative data rather than connecting to a real financial-data provider. This keeps the challenge focused on frontend product design and interaction while avoiding unnecessary authentication, API integration, and data-security complexity.

With a real week, I would connect the dashboard to a backend or financial-data provider, add real transaction ingestion, persistent user preferences, accessibility testing with assistive technologies, automated visual regression tests, and more detailed loading/error states.

## 5. AI usage and verification

AI tools were used during development for implementation assistance, debugging, responsive-layout suggestions, component iteration, and documentation drafting.

I personally reviewed and tested the generated code rather than treating it as a black box. I verified the application locally, tested the dashboard interactions, checked the responsive layout at 390px and 1440px, corrected mobile overflow issues, reviewed the component structure, and made the final product, visual, and interaction decisions.

The final implementation was kept intentionally understandable so that every major component and interaction can be explained during a technical follow-up.