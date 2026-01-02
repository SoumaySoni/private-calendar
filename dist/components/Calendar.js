"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Calendar = void 0;
var jsx_runtime_1 = require("react/jsx-runtime");
var react_1 = require("react");
var Calendar = function (_a) {
    var value = _a.value, onChange = _a.onChange;
    var _b = (0, react_1.useState)(value || new Date()), current = _b[0], setCurrent = _b[1];
    var daysInMonth = new Date(current.getFullYear(), current.getMonth() + 1, 0).getDate();
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsxs)("h3", { children: [current.toLocaleString("default", { month: "long" }), " ", current.getFullYear()] }), (0, jsx_runtime_1.jsx)("div", { style: { display: "grid", gridTemplateColumns: "repeat(7, 1fr)" }, children: __spreadArray([], Array(daysInMonth), true).map(function (_, i) {
                    var date = new Date(current.getFullYear(), current.getMonth(), i + 1);
                    return ((0, jsx_runtime_1.jsx)("button", { onClick: function () { return onChange === null || onChange === void 0 ? void 0 : onChange(date); }, children: i + 1 }, i));
                }) })] }));
};
exports.Calendar = Calendar;
