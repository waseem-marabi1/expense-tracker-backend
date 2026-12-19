const mongoose = require('mongoose')

const Expense = mongoose.model('Expense', {
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 3
    },
    amount: {
        type: Number,
        required: true,
        validate(val) {
            if (val <= 0) {
                throw new Error('Amount must be a positive number')
            }
        }
    },
    category: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    notes: {
        type: String,
        trim: true,
        default: ''
    },
    isPaid: {
        type: Boolean,
        default: true
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    }
})

module.exports = Expense
