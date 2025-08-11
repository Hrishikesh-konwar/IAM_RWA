import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use("/login", (req, res) => {
  // Placeholder for login route
  const redirectUrl =
    `https://${process.env.AUTH0_DOMAIN}/authorize?` +
    `client_id=${process.env.AUTH0_CLIENT_ID}&` +
    `redirect_uri=${process.env.AUTH0_CALLBACK_URL}&` +
    `response_type=code&` +
    `scope=openid%20profile%20email&state=someRandomeState`;

  res.json({ url: redirectUrl });
});

app.use("/callback", async (req, res) => {
  const { code } = req.query;
  const tokenResponse = await fetch(
    `https://${process.env.AUTH0_DOMAIN}/oauth/token`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        client_id: process.env.AUTH0_CLIENT_ID,
        client_secret: process.env.AUTH0_CLIENT_SECRET,
        code,
        redirect_uri: process.env.AUTH0_CALLBACK_URL,
        grant_type: "authorization_code",
      }),
    }
  );

  const { id_token, access_token } = await tokenResponse.json();

  if (!id_token || !access_token) {
    return res.status(400).json({ error: "Invalid token response" });
  }

  res.cookie("id_token", id_token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
  });
  res.cookie("access_token", access_token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
  });

  console.log("redirecting to dashboard");
  res.redirect("http://localhost:5173/dashboard");
});



app.get("/getToken", (req, res) => {
  const idToken = req.cookies.id_token;
  const accessToken = req.cookies.access_token;

  if (!idToken || !accessToken) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  // Decode and verify the ID token
  let decoded = null;
  try {
    // NOTE: In production, use Auth0's public key to verify the signature!
    decoded = jwt.decode(idToken, { complete: true });
    // For demo: just decode, not verify. For real apps, use jwt.verify() with the Auth0 public key.
  } catch (err) {
    return res.status(400).json({ error: "Invalid token", details: err.message });
  }

  res.json({ idToken, accessToken, user: decoded ? decoded.payload : null });
});

// Logout endpoint to clear cookies and redirect to login
app.get("/logout", (req, res) => {
  res.clearCookie("id_token", {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
  });
  res.clearCookie("access_token", {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
  });
  res.status(200).json({ message: "Logged out successfully" });
});
 


const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
