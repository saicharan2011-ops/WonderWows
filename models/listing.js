const mongoose=require("mongoose")
const Schema=mongoose.Schema;

const listingSchema=new Schema({
    title:String,
    description:String,
   image: {
  filename: { type: String, default: "listingimage" },
  url: {
    type: String,
    default: "https://images.unsplash.com/photo-1748989431517-89991935135b?q=80&w=1926&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    set: (v) =>
      v === "" ? "https://images.unsplash.com/photo-1748989431517-89991935135b?q=80&w=1926&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" : v,
  }
},
    price:{ type: Number, default: 0 },
    location:String,
    country:String,
    reviews: [{
        type: Schema.Types.ObjectId,
        ref: "Review"
    }],
    averageRating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    },
    totalReviews: {
        type: Number,
        default: 0
    },
    amenities: [{
        type: String
    }],
    maxGuests: {
        type: Number,
        default: 2
    },
    propertyType: {
        type: String,
        enum: ['Apartment', 'House', 'Villa', 'Condo', 'Cabin', 'Loft', 'Studio', 'Other'],
        default: 'Apartment'
    }
})

const Listing=mongoose.model("Listing",listingSchema);
module.exports=Listing;