/*
Practice task: Product card with typed props

Build a reusable ProductCard component.

1. Create a ProductCardProps interface with these properties:
   - title: required string
   - price: required number
   - inStock: optional boolean
2. Export a function component named ProductCard.
3. Destructure its props and use your interface to check their types.
4. Give inStock a default value of true.
5. Display the title and price inside a div.
6. Show "In stock" when inStock is true, otherwise show "Out of stock".
7. Add a "Buy now" button. Disable it when inStock is false.
   No click handler or shopping cart is needed yet.
8. Import the component into App.tsx and render these three products:
   - Notebook, price 80, inStock true
   - Pen, price 10, inStock false
   - Bag, price 500, with the inStock prop omitted

Expected behaviour:
- Notebook: "In stock", button enabled.
- Pen: "Out of stock", button disabled.
- Bag: "In stock", button enabled because of the default value.

Hints:
- Use ? to make a property optional in the interface.
- Return your JSX from the component.
- You can use a ternary expression or conditional rendering for the message.
- The button's disabled prop expects a boolean.
- Think about how !inStock relates to whether the button should be disabled.
- Focus on correct types and behaviour first. Styling is optional.

Extra type check:
Try passing price as a string and read the TypeScript error.
Then restore a number so the app can pass type checking.

Write your solution below. This file contains no component yet,
so import it in App.tsx after you have written the export.
*/

interface ProductCardProps{
   name: string;
   price: number;
   inStock?: boolean
};

export default function ProductCard({name, price, inStock = true}: ProductCardProps) {
   
   return (
      <div>

         <h3>Item Name: {name}</h3>

         <p>Price: ${price}</p>

         {inStock? <p>Item is in stock</p> : <p>Out of Stock</p>}

        <button disabled={!inStock}>Buy it</button>

      </div>
   )
}
