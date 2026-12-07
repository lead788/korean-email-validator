'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	checkEmailValid: { path: "/rest/check_email_valid", method: "POST" },
	checkEmailRiskBatch: { path: "/rest/email_risk_batch", method: "POST" },
};

/** 이메일 유효성 검사 */
function checkEmailValid(input, options) {
	return request(OPS.checkEmailValid, input, options);
}

/** 이메일 위험도 일괄 검사 */
function checkEmailRiskBatch(input, options) {
	return request(OPS.checkEmailRiskBatch, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		checkEmailValid: bind(checkEmailValid),
		checkEmailRiskBatch: bind(checkEmailRiskBatch),
	};
}

module.exports = checkEmailValid;
module.exports.default = checkEmailValid;
Object.assign(module.exports, { checkEmailValid, checkEmailRiskBatch, createClient, ApickError });
