const { default: mongoose } = require("mongoose");
const bcrypt = require('bcrypt')

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      required: true,
      type: String,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      minLength: [6, "Password must be atleast 6 chars"],
    },
    role: {
      type: String,
      enum: ["User", "Admin"],
      default: "User",
    },
    address: {
      city: String,
      state: String,
      zipCode: String,
    },
  },
  {
    timestamps: {
      createdAt: "createdAt", 
      updatedAt: false
    },
  }
);

UserSchema.pre("save", async function () {
    
    if (!this.isModified("password")) return ;
    
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    
});

const User = mongoose.model("User", UserSchema);

module.exports = { User };
