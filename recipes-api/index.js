const express = require("express");
const app = express();
const cors = require("cors");
const recipes = require("./recipes");
require("dotenv").config();
app.use(cors());

app.get("/", (req, res) => {
  const params = req?.query;
  if (params?.search && params?.search?.trim()?.length) {
    const lowerCaseSearch = params?.search?.toLowerCase();
    const filteredData = recipes?.filter((recipe) => {
      const includesName = recipe?.name
        ?.toLowerCase()
        ?.includes(lowerCaseSearch);
      const includesDescription = recipe?.description
        ?.toLowerCase()
        ?.includes(lowerCaseSearch);

      return includesName || includesDescription;
    });
    return res.json({ data: filteredData ?? [] });
  } else {
    return res.json({ data: recipes });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
