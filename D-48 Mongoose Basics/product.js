const mongoose = require("mongoose");
main().catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/shopApp');
}

const productSchema = new mongoose.Schema({
  name: {
    type:String,
    required: true,
    maxlength: 20
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  onsale: {
    type: Boolean,
    default: false
  },
  categories: [String],
  qty: {
    online: {
      type:Number,
      default: 0
    },
    inStore: {
      type:Number,
      default:0
    }
  }
});

productSchema.methods.toggleOnSale = function () {
  this.onsale = !this.onsale
  return this.save();
}

const Product = mongoose.model('Product',productSchema)
const bike = new Product({name: 'Mountain Bike', price:599})
const bike_helmet = new Product({name: 'Bike Helmet', price:29.99, onsale: true})
const bike_tires = new Product({name: 'Bike Tires', price:30.99, onsale: true})
const car = new Product({name: 'Car', price: 1999, onsale: true, categories: ['Travelling','4-Seater'], qty: {inStore: 30}})
// bike.save()
// bike_helmet.save()
// bike_tires.save()
// car.save()

const findProduct = async () => {
  const foundProduct = await Product.findOne({ name: 'Mountain Bike'});
  console.log(foundProduct)
  await foundProduct.toggleOnSale();
  console.log(foundProduct);
}

findProduct();