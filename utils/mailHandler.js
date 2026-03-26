const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: "sandbox.smtp.mailtrap.io",
    port: 2525,
    secure: false,
    auth: {
        user: "5414ce17a602fa",
        pass: "7fc3e16aff7312" // 👈 copy đúng từ Mailtrap
    },
});

module.exports = {
    sendMail: async function (to, password) {
        const info = await transporter.sendMail({
            from: 'test@gmail.com',
            to: to,
            subject: "Your account",
            text: `Password: ${password}`,
            html: `<b>Password: ${password}</b>`
        });

        console.log("Message sent:", info.messageId);
    }
}