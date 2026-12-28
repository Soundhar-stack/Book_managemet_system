import bcrypt from "bcrypt";
const password = "admin123";

const hashPassword = async (password: string) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  return hashedPassword;
}

hashPassword(password).then((hashedPassword) => {
  console.log("Hashed password:", hashedPassword);
});