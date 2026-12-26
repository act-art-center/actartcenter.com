import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  escapeHtml,
  MAX_BOOKING_BODY_BYTES,
  validateBookingInput,
} from "@/lib/booking-validation";

// Resend 무료 플랜: 계정 소유자 이메일로만 발송 가능
// 도메인 인증(resend.com/domains) 후 다른 수신자 추가 가능
const RECIPIENTS = ["actartkorea@gmail.com"];

export async function POST(request: Request) {
  try {
    if (request.headers.get("sec-fetch-site") === "cross-site") {
      return NextResponse.json({ error: "홈페이지에서 다시 시도해주세요." }, { status: 403 });
    }
    if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
      return NextResponse.json({ error: "예약 정보 형식을 확인해주세요." }, { status: 415 });
    }
    const declaredLength = Number(request.headers.get("content-length") || 0);
    if (declaredLength > MAX_BOOKING_BODY_BYTES) {
      return NextResponse.json(
        { error: "요청 내용이 너무 깁니다." },
        { status: 413 },
      );
    }

    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).length > MAX_BOOKING_BODY_BYTES) {
      return NextResponse.json(
        { error: "요청 내용이 너무 깁니다." },
        { status: 413 },
      );
    }

    let body: unknown;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { error: "올바른 예약 정보를 입력해주세요." },
        { status: 400 },
      );
    }

    const validation = validateBookingInput(body);
    if (!validation.ok) {
      return NextResponse.json(
        { error: validation.error },
        { status: validation.bot ? 422 : 400 },
      );
    }

    const { name, phone, email, service, message } = validation.data;

    if (!process.env.RESEND_API_KEY) {
      console.error("Booking API is missing RESEND_API_KEY");
      return NextResponse.json(
        { error: "예약 시스템을 잠시 이용할 수 없습니다." },
        { status: 503 },
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const serviceLabels: Record<string, string> = {
      "one-day-class": "오픈스튜디오 원데이 클래스",
      protective: "보호·의료 환경 미술심리치료",
      emotional: "정서·트라우마 중심 미술심리치료",
      depth: "심층 탐색·연구 기반 미술심리치료",
      individual: "개인 미술치료",
      group: "그룹 프로그램",
      child: "아동·청소년 미술치료",
      online: "온라인 미술치료",
      tci: "TCI 기질검사 및 상담",
      "drawing-assessment": "그림검사 및 상담 (HTP, KFD, BND, PITR 등)",
      other: "기타",
    };

    const serviceName = serviceLabels[service] || "미선택";
    const safe = {
      name: escapeHtml(name),
      phone: escapeHtml(phone),
      email: escapeHtml(email || "미기재"),
      serviceName: escapeHtml(serviceName),
      message: escapeHtml(message),
    };

    const { error } = await resend.emails.send({
      from: "ACT ART CENTER <onboarding@resend.dev>",
      to: RECIPIENTS,
      replyTo: email || undefined,
      subject: `[ACT ART CENTER] 새 예약 문의 — ${name.replace(/[\r\n]/g, " ")}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #00534b; border-bottom: 2px solid #00534b; padding-bottom: 12px;">
            새 예약 문의가 접수되었습니다
          </h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
            <tr>
              <td style="padding: 8px 12px; font-weight: bold; color: #1d1c15; width: 120px;">이름</td>
              <td style="padding: 8px 12px; color: #4a4639;">${safe.name}</td>
            </tr>
            <tr style="background: #fff9ee;">
              <td style="padding: 8px 12px; font-weight: bold; color: #1d1c15;">연락처</td>
              <td style="padding: 8px 12px; color: #4a4639;">${safe.phone}</td>
            </tr>
            <tr>
              <td style="padding: 8px 12px; font-weight: bold; color: #1d1c15;">이메일</td>
              <td style="padding: 8px 12px; color: #4a4639;">${safe.email}</td>
            </tr>
            <tr style="background: #fff9ee;">
              <td style="padding: 8px 12px; font-weight: bold; color: #1d1c15;">관심 프로그램</td>
              <td style="padding: 8px 12px; color: #4a4639;">${safe.serviceName}</td>
            </tr>
          </table>
          ${message ? `
          <div style="margin-top: 20px; padding: 16px; background: #f7f2e8; border-radius: 8px;">
            <p style="font-weight: bold; color: #1d1c15; margin: 0 0 8px 0;">메시지</p>
            <p style="color: #4a4639; margin: 0; white-space: pre-wrap;">${safe.message}</p>
          </div>
          ` : ""}
          <p style="margin-top: 24px; font-size: 12px; color: #c5bfb4;">
            이 메일은 actartcenter.com 예약 폼에서 자동 발송되었습니다.
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Booking delivery failed");
      return NextResponse.json(
        { error: "이메일 발송에 실패했습니다. 다시 시도해주세요." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: "예약 문의가 접수되었습니다." });
  } catch {
    console.error("Booking request failed");
    return NextResponse.json(
      { error: "예약 문의 처리 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
