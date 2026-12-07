export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface CheckEmailValidInput {
	/** 검사할 이메일 주소 하나입니다. @와 도메인을 포함한 전체 주소를 보내며 앞뒤 공백은 지우고 검사합니다. 형식이 틀리면 검사하지 않고 입력 오류로 끝납니다. 예: user@example.com */
	email: string;
}
/** 이메일 유효성 검사 */
export function checkEmailValid(input: CheckEmailValidInput, options?: ApickOptions): Promise<ApickResponse>;

export interface CheckEmailRiskBatchInput {
	/** 검사할 주소 목록입니다. 줄바꿈 또는 쉼표로 구분해 1~100건을 보냅니다. 빈 값은 건너뜁니다. 예: a@example.com,b@example.com */
	emails: string;
}
/** 이메일 위험도 일괄 검사 */
export function checkEmailRiskBatch(input: CheckEmailRiskBatchInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	checkEmailValid(input: CheckEmailValidInput, options?: ApickOptions): Promise<ApickResponse>;
	checkEmailRiskBatch(input: CheckEmailRiskBatchInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof checkEmailValid;
export default main;
