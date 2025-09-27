/**
 * 1. Make A CLASS THAT TAKE INPUT A BRAND NAME AND AM OBJECT(As shown in example)
 * 2. user must enter an object otherwise must show an error.
 * 3. make functions to read, update, add, and remove key value pairs.
 * 4. make two objects of this class.
 * 5. Do some experiments for self learning.
 * 6. Make a class and inherit its properties,use the super keyword and experiment with polymorphism.
 * 7. Write the all above code in vs code -> push to github -> submit the repo in group.
 */

// 1 to 3: The Brand Class
class Brand {
  constructor(brandName, data) {
    if (typeof data !== "object" || data === null || Array.isArray(data)) {
      throw new Error(
        "You must provide a valid object as the second argument."
      );
    }

    this.brandName = brandName;
    this.data = data;
  }

  // Read a key
  read(key) {
    return this.data[key] ?? `Key "${key}" not found.`;
  }

  // Update a key
  update(key, value) {
    if (key in this.data) {
      this.data[key] = value;
      console.log(`Updated "${key}" to "${value}".`);
    } else {
      console.log(`Key "${key}" does not exist. Use add() to create it.`);
    }
  }

  // Add a new key-value pair
  add(key, value) {
    if (key in this.data) {
      console.log(`Key "${key}" already exists. Use update() instead.`);
    } else {
      this.data[key] = value;
      console.log(`Added "${key}": "${value}"`);
    }
  }

  // Remove a key
  remove(key) {
    if (key in this.data) {
      delete this.data[key];
      console.log(`Removed key "${key}".`);
    } else {
      console.log(`Key "${key}" not found.`);
    }
  }

  // Show current state
  printData() {
    console.log(`\n${this.brandName} Data:`, this.data);
  }
}
// 4: Create Two Objects of This Class
const apple = new Brand("Apple", {
  founder: "Steve Jobs",
  yearFounded: 1976,
  products: ["iPhone", "MacBook"],
});

const samsung = new Brand("Samsung", {
  founder: "Lee Byung-chul",
  yearFounded: 1938,
  products: ["Galaxy", "QLED TV"],
});

// 5: Experiments (Testing Methods)
apple.printData(); // Show initial data
apple.read("founder"); // Read
apple.update("yearFounded", 1977); // Update
apple.add("headquarters", "California"); // Add
apple.remove("products"); // Remove
apple.printData(); // Show updated data

samsung.add("ceo", "Kim Ki Nam");
samsung.update("founder", "Samsung Group");
samsung.remove("nonExistentKey"); // Try removing a key that doesn't exist
samsung.printData();

// 6: Inheritance with TechBrand Class (Using super)
class TechBrand extends Brand {
  constructor(brandName, data, techFocus) {
    super(brandName, data); // Inherit from Brand
    this.techFocus = techFocus;
  }

  // Override printData (Polymorphism)
  printData() {
    console.log(`\n[${this.brandName} - Focus: ${this.techFocus}]`);
    console.table(this.data);
  }
}
// Using the Child Class
const tesla = new TechBrand('Tesla', {
  founder: 'Elon Musk',
  yearFounded: 2003,
  products: ['Model S', 'Model 3']
}, 'Electric Vehicles');

tesla.add('batteryTech', 'Lithium-ion');
tesla.printData();  // Calls the overridden method

