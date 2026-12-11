import { expect, test } from "@playwright/test";
import { validateAuth } from "../../lib/auth-validation";

test("login requires a valid email and a password", () => {
  expect(validateAuth("login", { email: "", password: "" })).toEqual({
    email: "Masukkan alamat email.",
    password: "Masukkan kata sandi.",
  });
  expect(validateAuth("login", { email: "nama@", password: "x" }).email).toBe("Format email belum benar, contoh: nama@email.com.");
  expect(validateAuth("login", { email: "nama@email.com", password: "x" })).toEqual({});
});

test("registration mirrors the API rules for name and password", () => {
  const errors = validateAuth("register", { name: "A", email: "nama@email.com", password: "1234567" });
  expect(errors.name).toBe("Nama minimal 2 karakter.");
  expect(errors.password).toBe("Kata sandi minimal 8 karakter.");
  expect(validateAuth("register", { name: "  Alya  ", email: "nama@email.com", password: "12345678" })).toEqual({});
  expect(validateAuth("register", { name: "x".repeat(101), email: "a@b.co", password: "12345678" }).name).toBe("Nama maksimal 100 karakter.");
});

test("password limit counts UTF-8 bytes like bcrypt does", () => {
  // 37 characters, 74 bytes: under 72 characters but over the byte limit.
  const errors = validateAuth("register", { name: "Alya", email: "a@b.co", password: "é".repeat(37) });
  expect(errors.password).toBe("Kata sandi terlalu panjang (maksimal 72 byte; huruf beraksen dihitung 2 byte).");
  expect(validateAuth("register", { name: "Alya", email: "a@b.co", password: "é".repeat(36) }).password).toBeUndefined();
});

test("instructor registration uses the same rules", () => {
  expect(validateAuth("register-instructor", { name: "", email: "a@b.co", password: "12345678" }).name).toBe("Masukkan nama lengkap.");
});
