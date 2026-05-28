interface Item {
  type: "book" | "electronics" | "clothing";
  id: string;
  price: number;
}

interface Book extends Item {
  type: "book";
  title: string;
  author: string;
}

interface Electronics extends Item {
  type: "electronics";
  item: string;
  model: string;
  warranty?: number;
}

interface Clothing extends Item {
  type: "clothing";
  item: string;
  brand: string;
  size?: "S" | "M" | "L";
}

type Product = Book | Electronics | Clothing;

class Collection<T> {
  items: T[];

  constructor(items: T[]) {
    this.items = items;
  }

  getAll(): T[] {
    return this.items;
  }

  filter(callback: (item: T) => boolean): T[] {
    return this.items.filter(callback);
  }
}

function renderProduct(product: Product): string {
  let productInfo = "";

  switch (product.type) {
    case "book":
      productInfo = `Book: ${product.title} by ${product.author}`;
      break;

    case "electronics":
      productInfo = `Electronics: ${product.item} - ${product.model}`;

      if (product.warranty !== undefined) {
        productInfo += ` - Warranty: ${product.warranty} year(s)`;
      }

      break;

    case "clothing":
      productInfo = `Clothing: ${product.item} by ${product.brand}`;

      if (product.size !== undefined) {
        productInfo += ` - Size ${product.size}`;
      }

      break;

    default:
      throw new Error(`Unknown product type: ${JSON.stringify(product)}`);
  }

  return `
    <div class="item" id="${product.id}">
      <p>${productInfo}</p>
      <p class="price">${product.price}</p>
    </div>
  `;
}

const products = new Collection<Product>([
  {
    type: "book",
    id: "book-1",
    price: 14.99,
    title: "The Design of Everyday Things",
    author: "Don Norman",
  },
  {
    type: "electronics",
    id: "electronics-1",
    price: 249.99,
    item: "Headphones",
    model: "Studio Pro",
    warranty: 2,
  },
  {
    type: "clothing",
    id: "clothing-1",
    price: 39.99,
    item: "Jacket",
    brand: "Northline",
    size: "M",
  },
]);

function showProducts(filter?: Product["type"]): void {
  const output = document.getElementById("output");

  if (!output) {
    return;
  }

  const visibleProducts = filter
    ? products.filter((product) => product.type === filter)
    : products.getAll();

  output.innerHTML = visibleProducts.map(renderProduct).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("all")?.addEventListener("click", () => {
    showProducts();
  });

  document.getElementById("books")?.addEventListener("click", () => {
    showProducts("book");
  });

  document.getElementById("electronics")?.addEventListener("click", () => {
    showProducts("electronics");
  });

  document.getElementById("clothing")?.addEventListener("click", () => {
    showProducts("clothing");
  });

  showProducts();
});