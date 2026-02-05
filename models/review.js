const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const reviewSchema = new Schema({
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    comment: {
        type: String,
        required: true,
        trim: true,
        maxlength: 1000
    },
    author: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    listing: {
        type: Schema.Types.ObjectId,
        ref: "Listing",
        required: true
    },
    verified: {
        type: Boolean,
        default: false
    },
    helpful: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Index for better query performance
reviewSchema.index({ listing: 1, createdAt: -1 });
reviewSchema.index({ rating: 1 });
reviewSchema.index({ verified: 1 });

// Update the updatedAt field before saving
reviewSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

// Static method to get average rating for a listing
reviewSchema.statics.getAverageRating = async function(listingId) {
    const result = await this.aggregate([
        { $match: { listing: listingId, verified: true } },
        { $group: { _id: null, averageRating: { $avg: "$rating" }, totalReviews: { $sum: 1 } } }
    ]);
    
    if (result.length > 0) {
        return {
            averageRating: Math.round(result[0].averageRating * 10) / 10,
            totalReviews: result[0].totalReviews
        };
    }
    return { averageRating: 0, totalReviews: 0 };
};

// Static method to get rating distribution
reviewSchema.statics.getRatingDistribution = async function(listingId) {
    const result = await this.aggregate([
        { $match: { listing: listingId, verified: true } },
        { $group: { 
            _id: "$rating", 
            count: { $sum: 1 } 
        }},
        { $sort: { _id: -1 } }
    ]);
    
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    result.forEach(item => {
        distribution[item._id] = item.count;
    });
    
    return distribution;
};

// Instance method to format date
reviewSchema.methods.getFormattedDate = function() {
    return this.createdAt.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};

const Review = mongoose.model("Review", reviewSchema);
module.exports = Review;
