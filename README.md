# Product Showcase

This lab was completed as part of my freeCodeCamp Front End Development Libraries coursework, using plain TypeScript with provided HTML and CSS.

The objective was to build the functionality for a product showcase page. The app renders different product types, filters them by category, and updates the displayed products when the user clicks the filter buttons.

## Learning Objectives

- Define shared object structure with TypeScript interfaces.
- Extend interfaces for specific product types.
- Use literal types such as `"book"`, `"electronics"`, and `"clothing"`.
- Create a union type combining multiple product interfaces.
- Build a generic `Collection<T>` class.
- Use typed constructor parameters and class properties.
- Write a typed `filter()` method with a callback function.
- Use type narrowing with `switch` statements.
- Render different HTML depending on the product type.
- Update the DOM using TypeScript.
- Attach click event listeners after `DOMContentLoaded`.

## Key Features

- Product data stored in a typed collection.
- Supports books, electronics, and clothing products.
- Renders product cards into the `#output` element.
- Displays product price and category-specific details.
- Filter buttons for all products, books, electronics, and clothing.
- Shows all products by default on page load.

## Notes

This was a coursework-focused lab rather than a full production app. The main goal was to practise TypeScript interfaces, generics, union types, type narrowing, and DOM interaction while matching the required freeCodeCamp test structure.