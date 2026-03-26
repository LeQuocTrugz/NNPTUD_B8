const xlsx = require('xlsx');
const userModel = require('../schemas/users');
const crypto = require('crypto');
const nodemailer = require('nodemailer');
const mongoose = require('mongoose');
const { sendMail } = require('./mailHandler');

// 👉 sửa role USER ID của bạn
const USER_ROLE_ID = "69c4f7093ec499e7a62193e1";

// random password 16 ký tự
function generatePassword() {
    return crypto.randomBytes(8).toString('hex'); // 16 ký tự
}

// cấu hình gửi mail
const transporter = nodemailer.createTransport({
    service: 'sandbox.smtp.mailtrap.io',
    auth: {
        user: 'YOUR_EMAIL@gmail.com',
        pass: 'YOUR_APP_PASSWORD'
    }
});

// gửi email
async function sendEmail(to, password) {
    await transporter.sendMail({
        from: 'YOUR_EMAIL@gmail.com',
        to: to,
        subject: 'Your account',
        text: `Your password is: ${password}`
    });
}
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
async function importUsersFromExcel(filePath) {
    const workbook = xlsx.readFile(filePath);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = xlsx.utils.sheet_to_json(sheet);

    for (let row of data) {
    let existed = await userModel.findOne({
        username: row.username
    });

    if (existed) {
        console.log(`Skip ${row.username} (duplicate)`);
        continue;
    }

    let password = generatePassword();

    let newUser = new userModel({
        username: row.username,
        email: row.email,
        password: password,
        role: USER_ROLE_ID
    });

    await newUser.save();
    await sendMail(row.email, password);
    await sleep(1000);
}

    console.log("IMPORT DONE");
}

module.exports = importUsersFromExcel;