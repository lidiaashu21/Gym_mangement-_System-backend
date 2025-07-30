"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllUser = exports.register_customer = void 0;
const data_source_1 = require("../data-source");
const User_1 = require("../entity/User");
const userRepositary = data_source_1.AppDataSource.getRepository(User_1.User);
const register_customer = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { fullName, email, password, role, phone } = req.body;
        const newUser = userRepositary.create({
            fullName,
            role,
            password,
            phone,
            email,
        });
        yield userRepositary.save(newUser);
        res.status(201).json(newUser);
    }
    catch (error) {
        res.status(500).json({ message: "Error happen in the registor user" });
    }
});
exports.register_customer = register_customer;
const getAllUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const customers = yield userRepositary.find();
        res.status(200).json(customers);
    }
    catch (error) {
        res.status(500).json({
            message: "Error fatchiing data of customer",
        });
    }
});
exports.getAllUser = getAllUser;
