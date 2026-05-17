import Profile from "../models/profile.model.js";
import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import crypto from "crypto";
import PDFDocument from "pdfkit";
import fs from "fs";
import ConnectionRequest from "../models/connections.model.js";



/* ================= PDF GENERATOR ================= */
const convertUserDataToPDF = async (userData) => {
  const doc = new PDFDocument();
  const outputPath = crypto.randomBytes(32).toString("hex") + ".pdf";
  const stream = fs.createWriteStream(path.join("./uploads/", outputPath));
  doc.pipe(stream);


      // Profile Picture (safe)
      const profilePicPath = `./uploads/${userData.userId.profilePicture}`;
      if (fs.existsSync(profilePicture)) {
          doc.image(profilePicPath, { width: 100, align: "center" });
        }
      
//user Info
   
      doc.fontSize(14).text(`Name: ${userData.userId.name}`);
      doc.fontSize(14).text(`Username: ${userData.userId.username}`);
      doc.fontSize(14).text(`Email: ${userData.userId.email}`);
      doc.fontSize(14).text(`Bio: ${userData.bio || "-"}`);
      doc.fontSize(14).text(`Current Position: ${userData.currPost || "-"}`);

      // Past Work
         doc.fontSize(14).text(`Past Work: `);

        userData.pastWork.forEach((work) => {
          doc.moveDown(0.5);
            doc.fontSize(12).text(`Company Name: ${work.company}`);
            doc.fontSize(12).text(`Position: ${work.position}`);
            doc.fontSize(12).text(`Years: ${work.years}`);
        });
          
          doc.end();

          return outputPath;
      };

      export const register = async (req, res) => {
        try{
          const { name, email, password, username } = req.body;
          if (!name || !email || !password || !username) {
            return res.status(400).json({ message: "All fields are required" });
          }

          const user = await User.findOne({ email });
          if (user) {
            return res.status(400).json({ message: "User already exists" });
          }
          const hashedPassword = await bcrypt.hash(password, 10);

          const newUser = await User.create({
            name,
            email,
            username,
            password: hashedPassword,
          });

          await newUser.save();
          const profile = new Profile({ userId: newUser._id });
          await profile.save();
          return res.json({message: "User created successfully"});
        }catch(error){
          return res.status(500).json({ message: error.message });
        }
      };

/* ================= LOGIN (Fixed & Optimized) ================= */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User does not exist" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // 1. Generate Token
    const token = crypto.randomBytes(32).toString("hex");
    // 2. SAVE the token to the user in the database
    await User.updateOne({ _id: user._id }, {  token });
    return res.json({token: token});
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

/* ================= UPLOAD PROFILE PICTURE ================= */
export const uploadProfilePicture = async (req, res) => {
  const { token } = req.body;
  try {

    const user = await User.findOne({ token });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    user.profilePicture = req.file.filename;
    await user.save();
    return res.json({ message: "Profile picture updated" });

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

/* ================= UPDATE USER ================= */
export const updateUserProfile = async (req, res) => {
  try {
    const { token, ...newUserData } = req.body;

    const user = await User.findOne({ token });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const {username, email} = newUserData;
    const existingUser = await User.findOne({ $or: [{ username }, { email }] });

    if (existingUser && existingUser._id.toString() !== user._id.toString()) {
      return res.status(400).json({ message: "Username or email already in use" });
    }
    Object.assign(user, newUserData);
    await user.save();

    return res.json({ message: "User updated" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

/* ================= GET USER + PROFILE (GET + QUERY) ================= */
export const getUserAndProfile = async (req, res) => {
  try {
    const { token } = req.query;

    console.log(`Token: ${token}`);
    

    if (!token) {
      return res.status(400).json({ message: "Token is required" });
    }

    const user = await User.findOne({ token });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const profile = await Profile.findOne({ userId: user._id }).populate(
      "userId",
      "name email username profilePicture"
    );

    return res.json({ userProfile: profile });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

/* ================= UPDATE PROFILE ================= */
export const updateProfileData = async (req, res) => {
  try {
    const { token, ...profileData } = req.body;

    const user = await User.findOne({ token });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const profile = await Profile.findOne({ userId: user._id });
    Object.assign(profile, profileData);
    await profile.save();

    return res.json({ message: "Profile updated" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

/* ================= GET ALL USERS ================= */
export const getAllUserProfile = async (req, res) => {
  try {
    const profiles = await Profile.find().populate(
      "userId",
      "name username email profilePicture"
    );
    return res.json({ profiles });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

/* ================= DOWNLOAD PROFILE PDF ================= */
export const downloadProfile = async (req, res) => {
    const user_id = req.query.id;

    const userProfile = await Profile.findOne({ userId: user_id }).populate(
      "userId",
      "name username email profilePicture"
    );

    let outputPath = convertUserDataToPDF(userProfile);
    return res.json({ file: outputPath });

 
};

/* ================= CONNECTION REQUEST (SAFE PLACEHOLDER) ================= */
export const sendConnectionRequest = async (req, res) => {
  const { token, connectionId } = req.body;

  try {
    const user = await User.findOne({ token });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const connectionUser = await User.findById(connectionId);

    if (!connectionUser) {
      return res.status(404).json({ message: "Connection user not found" });
    }
    // Placeholder logic for sending connection request

    const existingRequest = await ConnectionRequest.findOne({
      userId: user._id,
      connectionId: connectionUser._id,
    });

    if (existingRequest) {
      return res.status(400).json({ message: "Request already sent" });
    }

    const request = new ConnectionRequest({
      userId: user._id,
      connectionId: connectionUser._id,
      status_accepted: false, // null = pending, true = accepted, false = rejected
    });

    await request.save();

    return res.json({ message: "Connection request sent" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};


export const getMyConnectionsRequests = async (req, res) => {
  const { token } = req.query;
  try {
    const user = await User.findOne({ token });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const connections = await ConnectionRequest.find({ userId: user._id, }).populate("connectionId", "name username email profilePicture");
    return res.json({ connections });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};


export const whatAreMyConnections = async (req, res) => {
  const { token } = req.body;
  try{
    const user = await User.findOne({ token });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const connections = await ConnectionRequest.find({
      connectionId: user._id,
    }).populate("userId", "name username email profilePicture");
    return res.json(connections);
  }catch(err){
    return res.status(500).json({ message: err.message });  
  }
};

export const acceptConnectionRequest = async (req, res) => {
  const { token, requestId, action_type } = req.body.params;

  try{
    const user = await User.findOne({ token });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    } 
    const connection = await ConnectionRequest.findOne({
      _id: requestId,
    });

    if (!connection) {
      return res.status(404).json({ message: "Connection request not found" });
    }

    if (action_type === "accept") {
      connection.status_accepted = true;
    } else {
      connection.status_accepted = false;
    }
    await connection.save();
    return res.json({ message: "Request Updated" });
  }catch(err){
    return res.status(500).json({ message: err.message });  
  }
};

export const getUserProfileAndUserBasedOnUsername = async (req, res) => {
  const { username } = req.query;
  try {
    const user = await User.findOne({username});
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const userProfile = await Profile.findOne({ userId: user._id }).populate(
      "userId",
      "name email username profilePicture"
    );
    return res.json({ user, userProfile });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
