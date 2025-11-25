import express, { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import cors from "cors";

const app = express();
const port = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

const JWT_SECRET = "ESTO_ES_UN_SECRETO_MUY_SEGURO_NO_LO_COMPARTAS";     
const JWT_EXPIRES_IN = "1h";

type User = {
  id: number;
  email: string;
  password: string;
};

const usersPath = path.join(__dirname, "users.json");
const users: User[] = JSON.parse(fs.readFileSync(usersPath, "utf-8"));

app.get("/", (req: Request, res: Response) => {
  res.send("API de Rentmote funcionando 🚀");
});

app.post("/login", (req: Request, res: Response) => {
  const { email, password } = req.body as {
    email: string;
    password: string;
  };

  if (!email || !password) {
    return res.status(400).json({
      message: "Email y password son requeridos",
    });
  }

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({
      message: "Credenciales inválidas",
    });
  }

  const payload = {
    sub: user.id,
    email: user.email,
  };

  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

  return res.json({
    token,
    user: {
      ...user,
      password: undefined,
    },
  });
});

interface TokenPayload extends JwtPayload {
  sub: string;
  email: string;
}

interface AuthRequest extends Request {
  user?: TokenPayload;
}

function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ message: "Token no proporcionado", code: "TOKEN_MISSING" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as TokenPayload;
    req.user = decoded;
    return next();
  } catch (error) {
    if (error) {
      return res.status(401).json({
        message: "Tu sesión ha expirado. Por favor, inicia sesión de nuevo.",
        code: "TOKEN_EXPIRED",
      });
    }

    return res.status(401).json({
      message: "Token inválido.",
      code: "TOKEN_INVALID",
    });
  }
}

app.get("/me", authMiddleware, (req: AuthRequest, res: Response) => {
  return res.json({
    message: "Ruta protegida OK",
    user: req.user,
  });
});

app.listen(port, () => {
  console.log(`Backend app listening on port ${port}`);
});
