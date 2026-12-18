import { AppError, errorHandler } from "./errorHandler.js";

function createMockRes() {
  return {
    statusCode: null,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(data) {
      this.body = data;
      return this;
    },
  };
}

const req = {};

const errorOne = new AppError("Application not found", 404);
const errorTwo = new AppError("Duplicate application", 409);
const errorThree = new AppError("Database unavailable", 503);
const errorFour = Error("Something broke");

const next = () => {};

function testErrors(err) {
  const res = createMockRes();
  errorHandler(err, req, res, next);
  return res;
}

const resOne = testErrors(errorOne);
const resTwo = testErrors(errorTwo);
const resThree = testErrors(errorThree);
const resFour = testErrors(errorFour);

console.log("Test 1:", JSON.stringify(resOne, null, 2));
console.log("Test 2:", JSON.stringify(resTwo, null, 2));
console.log("Test 3:", JSON.stringify(resThree, null, 2));
console.log("Test 4:", JSON.stringify(resFour, null, 2));
