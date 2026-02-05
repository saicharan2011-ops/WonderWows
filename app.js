const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Listing = require("./models/listing.js");
const Review = require("./models/review.js");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const session = require("express-session");
const flash = require("connect-flash");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"/public")));

app.use(session({
    secret: "wanderwows-secret-key",
    resave: false,
    saveUninitialized: true,
    cookie: {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000
    }
}));

// Flash messages
app.use(flash());

// Flash messages middleware
app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.info = req.flash("info");
    next();
});

const MONGO_URL = "mongodb://127.0.0.1:27017/wonderwows";

async function main() {
    await mongoose.connect(MONGO_URL);
}

main()
    .then(() => {
        console.log("connected to DB");
    })
    .catch((err) => {
        console.log("Error connecting to DB:", err);
    });

app.get("/", async (req, res) => {
    try {
        const featuredListings = await Listing.find().limit(6).populate('reviews');
        res.render("home", { featuredListings });
    } catch (error) {
        req.flash("error", "Failed to load featured listings.");
        res.render("home", { featuredListings: [] });
    }
});

//index file

app.get("/listings", async (req, res) => {
    try {
        const allListings = await Listing.find().populate('reviews');
    res.render("listings/index", { allListings });
    } catch (error) {
        req.flash("error", "Failed to load listings.");
        res.render("listings/index", { allListings: [] });
    }
});

// new route

app.get("/listings/new",async(req,res)=>{
    res.render("listings/new.ejs")
})

app.post("/listings",async(req,res)=>{
    try {
    const newListing=new Listing(req.body.listing);
    await newListing.save();
        req.flash("success", "Listing created successfully!");
        res.redirect("/listings");
    } catch (error) {
        req.flash("error", "Failed to create listing. Please try again.");
        res.redirect("/listings/new");
    }
});

//Show route

app.get("/listings/:id",async(req,res)=>{
    try {
    let{id}=req.params;
        const listing=await Listing.findById(id).populate({
            path: 'reviews',
            options: { sort: { createdAt: -1 }, limit: 3 }
        });
        
        if (!listing) {
            req.flash("error", "Listing not found!");
            return res.redirect("/listings");
        }
        
        res.render("listings/show.ejs",{listing});
    } catch (error) {
        req.flash("error", "Failed to load listing.");
        res.redirect("/listings");
    }
})

// edit Route
app.get("/listings/:id/edit",async(req,res)=>{
    let{id}=req.params;
    const listing=await Listing.findById(id);
    res.render("listings/edit.ejs",{listing})
})


app.put("/listings/:id",async(req,res)=>{
    try {
let{id}=req.params;
        await Listing.findByIdAndUpdate(id,{...req.body.listing});
        req.flash("success", "Listing updated successfully!");
res.redirect("/listings");
    } catch (error) {
        req.flash("error", "Failed to update listing. Please try again.");
        res.redirect(`/listings/${req.params.id}/edit`);
    }
})

app.delete("/listings/:id",async(req,res)=>{
    try {
    let{id}=req.params;
    await Listing.findByIdAndDelete(id);
        req.flash("success", "Listing deleted successfully!");
        res.redirect("/listings");
    } catch (error) {
        req.flash("error", "Failed to delete listing. Please try again.");
        res.redirect("/listings");
    }
})

// Review Routes

// Get all reviews for a listing
app.get("/listings/:id/reviews", async (req, res) => {
    try {
        const { id } = req.params;
        const listing = await Listing.findById(id).populate({
            path: 'reviews',
            options: { sort: { createdAt: -1 } }
        });
        
        if (!listing) {
            req.flash("error", "Listing not found!");
            return res.redirect("/listings");
        }
        
        res.render("reviews/index", { listing });
    } catch (error) {
        req.flash("error", "Failed to load reviews.");
        res.redirect(`/listings/${req.params.id}`);
    }
});

// Show review form
app.get("/listings/:id/reviews/new", async (req, res) => {
    try {
        const { id } = req.params;
        const listing = await Listing.findById(id);
        
        if (!listing) {
            req.flash("error", "Listing not found!");
            return res.redirect("/listings");
        }
        
        res.render("reviews/new", { listing });
    } catch (error) {
        req.flash("error", "Failed to load review form.");
        res.redirect(`/listings/${req.params.id}`);
    }
});

// Create new review
app.post("/listings/:id/reviews", async (req, res) => {
    try {
        const { id } = req.params;
        const listing = await Listing.findById(id);
        
        if (!listing) {
            req.flash("error", "Listing not found!");
            return res.redirect("/listings");
        }
        
        const review = new Review({
            ...req.body.review,
            listing: id,
            verified: true // Auto-verify for now, can be changed to false for moderation
        });
        
        await review.save();
        
        // Add review to listing
        listing.reviews.push(review._id);
        
        // Calculate new average rating
        const ratingData = await Review.getAverageRating(id);
        listing.averageRating = ratingData.averageRating;
        listing.totalReviews = ratingData.totalReviews;
        
        await listing.save();
        
        req.flash("success", "Thank you for your review!");
        res.redirect(`/listings/${id}`);
    } catch (error) {
        console.error("Review creation error:", error);
        req.flash("error", "Failed to submit review. Please try again.");
        res.redirect(`/listings/${id}/reviews/new`);
    }
});

// Show edit review form
app.get("/reviews/:reviewId/edit", async (req, res) => {
    try {
        const { reviewId } = req.params;
        const review = await Review.findById(reviewId).populate('listing');
        
        if (!review) {
            req.flash("error", "Review not found!");
            return res.redirect("/listings");
        }
        
        res.render("reviews/edit", { review });
    } catch (error) {
        req.flash("error", "Failed to load review.");
        res.redirect("/listings");
    }
});

// Update review
app.put("/reviews/:reviewId", async (req, res) => {
    try {
        const { reviewId } = req.params;
        const review = await Review.findById(reviewId).populate('listing');
        
        if (!review) {
            req.flash("error", "Review not found!");
            return res.redirect("/listings");
        }
        
        await Review.findByIdAndUpdate(reviewId, req.body.review);
        
        // Recalculate average rating for the listing
        const ratingData = await Review.getAverageRating(review.listing._id);
        await Listing.findByIdAndUpdate(review.listing._id, {
            averageRating: ratingData.averageRating,
            totalReviews: ratingData.totalReviews
        });
        
        req.flash("success", "Review updated successfully!");
        res.redirect(`/listings/${review.listing._id}`);
    } catch (error) {
        req.flash("error", "Failed to update review.");
        res.redirect(`/reviews/${req.params.reviewId}/edit`);
    }
});

// Delete review
app.delete("/reviews/:reviewId", async (req, res) => {
    try {
        const { reviewId } = req.params;
        const review = await Review.findById(reviewId).populate('listing');
        
        if (!review) {
            req.flash("error", "Review not found!");
            return res.redirect("/listings");
        }
        
        const listingId = review.listing._id;
        
        // Remove review from listing
        await Listing.findByIdAndUpdate(listingId, {
            $pull: { reviews: reviewId }
        });
        
        // Delete the review
        await Review.findByIdAndDelete(reviewId);
        
        // Recalculate average rating
        const ratingData = await Review.getAverageRating(listingId);
        await Listing.findByIdAndUpdate(listingId, {
            averageRating: ratingData.averageRating,
            totalReviews: ratingData.totalReviews
        });
        
        req.flash("success", "Review deleted successfully!");
        res.redirect(`/listings/${listingId}`);
    } catch (error) {
        req.flash("error", "Failed to delete review.");
        res.redirect("/listings");
    }
});

// Mark review as helpful
app.post("/reviews/:reviewId/helpful", async (req, res) => {
    try {
        const { reviewId } = req.params;
        await Review.findByIdAndUpdate(reviewId, { $inc: { helpful: 1 } });
        res.json({ success: true });
    } catch (error) {
        res.json({ success: false, error: "Failed to update helpful count" });
    }
});

// 404 Error Handler
app.use((req, res) => {
    res.status(404).render("error", {
        error: "Page Not Found",
        message: "The page you're looking for doesn't exist."
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).render("error", { 
        error: "Something went wrong!",
        message: "We're working to fix this issue. Please try again later."
    });
});

app.listen(8000, () => {
    console.log("WanderWows server is running on port 8000");
    console.log("Visit: http://localhost:8000");
});