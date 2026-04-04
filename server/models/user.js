// WHY: mongoose lets us define a schema — a blueprint for what a User looks like in MongoDB
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true, // WHY: every user must have a name
      trim: true,     // WHY: removes accidental spaces before/after
    },
    email: {
      type: String,
      required: true,
      unique: true,   // WHY: no two users can share the same email
      lowercase: true // WHY: stores email as lowercase to avoid duplicates like User@gmail.com vs user@gmail.com
    },
    password: {
      type: String,
      required: true  // WHY: we store the bcrypt hash here, never plain text
    }
  },
  {
    timestamps: true  // WHY: automatically adds createdAt and updatedAt fields
  }
);

export default mongoose.model('User', userSchema);