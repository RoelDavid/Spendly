import { CATEGORIES } from "./categories";

export default function validateExpense ({ title, amount, category, date}) {
  if (!title || title.trim() === "") {
    return "Please add a Title."
  }
  if (typeof amount !== "number" || amount <= 0) {
    return "Amount must be above 0."
  }
  if (!CATEGORIES.includes(category)) {return "Please pick a category"}
  if (!date) {return "Please pick a date"
  }
  return null;
}