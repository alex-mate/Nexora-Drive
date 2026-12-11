import { body } from "express-validator";

const registerValidator = [
    body("username")
        .trim()
        .notEmpty()
        .withMessage("Username is required")
        .isLength({min:1, max:100})
        .withMessage("username must be between 1 and 100 characters."),
    
    body("password")
        .isString()
        .withMessage("Password must be a text").bail()
        .notEmpty()
        .withMessage("Password is required")
        .isLength({min: 6})
        .withMessage("Password need to be at least 6 characters long")
        .isByteLength({max:72})
        .withMessage("Password must not exceed 72 bytes"),
    
    body("password_confirm")
        .isString().withMessage("Please confirm your password").bail()
        .custom((value, {req})=>{
            if (value !== req.body.password) {
                throw new Error("Passwords do not match");
            }
            return true;
        })
]

const loginValidator = [
        body("username")
         .trim()
         .notEmpty()
         .withMessage("Username is required")
         .isLength({min:1, max:100})
         .withMessage("username must be between 1 and 100 characters."),

        body("password")
        .isString()
        .withMessage("Password must be a text").bail()
        .notEmpty()
        .withMessage("Password is required")
        .isLength({min: 6})
        .withMessage("Password need to be at least 6 characters long")
        .isByteLength({max:72})
        .withMessage("Password must not exceed 72 bytes"),
        
]

const folderValidator = [
    body("name")
        .isString().withMessage("Folder name must be text").bail()
        .trim()
        .notEmpty().withMessage("Folder name is required"),
];

export { folderValidator, registerValidator,
     loginValidator
};
