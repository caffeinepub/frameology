import Text "mo:core/Text";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";

actor {
  type Category = {
    #frames;
    #prints;
    #gallerySets;
    #gifts;
  };

  type Product = {
    name : Text;
    priceCents : Nat;
    description : Text;
    category : Category;
    imageKey : Text;
  };

  module Product {
    public func compare(product1 : Product, product2 : Product) : Order.Order {
      Text.compare(product1.name, product2.name);
    };
  };

  type BrandInfo = {
    tagline : Text;
    about : Text;
  };

  let products = Map.empty<Text, Product>();

  let brandInfo : BrandInfo = {
    tagline = "Frame the moments that matter";
    about = "Frameology is dedicated to helping you showcase your favorite memories and artwork with stunning frames and prints. Our products are crafted with care to bring beauty and warmth to your home.";
  };

  // Seed products in initialization step
  system func preupgrade() {
    products.clear();
    products.add(
      "blackFrame",
      {
        name = "Black Frame";
        priceCents = 4500;
        description = "Sleek black frame perfect for modern homes.";
        category = #frames;
        imageKey = "black_frame.png";
      },
    );
    products.add(
      "oakFrame",
      {
        name = "Oak Frame";
        priceCents = 5000;
        description = "Classic oak wooden frame for timeless style.";
        category = #frames;
        imageKey = "oak_frame.png";
      },
    );
    products.add(
      "whiteFrame",
      {
        name = "White Frame";
        priceCents = 4200;
        description = "Minimalist white frame for clean interiors.";
        category = #frames;
        imageKey = "white_frame.png";
      },
    );
    products.add(
      "botanicalPrint",
      {
        name = "Botanical Print";
        priceCents = 3000;
        description = "Beautiful botanical art print for nature lovers.";
        category = #prints;
        imageKey = "botanical_print.png";
      },
    );
    products.add(
      "abstractPrint",
      {
        name = "Abstract Print";
        priceCents = 3200;
        description = "Modern abstract art print for contemporary spaces.";
        category = #prints;
        imageKey = "abstract_print.png";
      },
    );
    products.add(
      "galleryWallSet",
      {
        name = "Gallery Wall Set";
        priceCents = 12000;
        description = "Complete set for creating stunning gallery walls.";
        category = #gallerySets;
        imageKey = "gallery_wall_set.png";
      },
    );
    products.add(
      "giftSet",
      {
        name = "Gift Set";
        priceCents = 6000;
        description = "Perfect gift set including a frame and print.";
        category = #gifts;
        imageKey = "gift_set.png";
      },
    );
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray().sort();
  };

  public query ({ caller }) func getProductsByCategory(category : Category) : async [Product] {
    products.values().toArray().filter(
      func(p) {
        p.category == category;
      }
    ).sort();
  };

  public query ({ caller }) func getBrandInfo() : async BrandInfo {
    brandInfo;
  };

  public query ({ caller }) func getProductByName(name : Text) : async Product {
    switch (products.get(name)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };
};
