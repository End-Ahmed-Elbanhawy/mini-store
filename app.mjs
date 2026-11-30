import { sequelize } from "./config/db.mjs";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import notFound from "./middleware/not-found.mjs";
import errorHandler from "./middleware/error-handler.mjs";
import helmet from "helmet";
import { categoriesRouter } from "./routes/categories.routes.mjs";
import { authRouter } from "./routes/auth.routes.mjs";
import { productsRouter } from "./routes/products.routes.mjs";

await sequelize.authenticate();

const app = express();

app.disable("x-powered-by");

app.set("json spaces", 2);

app.use(helmet());

app.use(cors());

app.use(morgan("combined"));

app.use(express.json());

//routes
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/categories", categoriesRouter);
app.use("/api/v1/products", productsRouter);

app.use(notFound);

app.use(errorHandler);

const port = process.env.PORT || 3000;

app.listen(port, () =>
  console.log(`Server is running on http://localhost:${port}`),
);
