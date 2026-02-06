const mongoose = require("mongoose");
const bcrypt = require('bcrypt')
const z = require('zod')

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
    minLength: [6, "Password must be atleast 6 chars"],
  },
  role: {
    type: String,
    required: true,
    enum: ["User", "Admin"],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  address:{
    street: String,
    city: String,
    zipCode: String
  }
});

UserSchema.pre("save", async function(){

        if (!this.isModified('password')) return;
        
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt); 
      

})

const User = mongoose.model("User", UserSchema)

const userRegistrationSchema = z.object({
    name: z.string(),
    email: z.email(),
    password: z.string().min(6),
    role:  z.enum(["User", "Admin"]),
    address: z.object({
        city: z.string(),
        street : z.string(),
        zipCode: z.string(),
    })
  });
  
const userLoginSchema = z.object({
    email: z.string(),
    password: z.string().min(6),
  });

module.exports = {userLoginSchema, userRegistrationSchema, User}
