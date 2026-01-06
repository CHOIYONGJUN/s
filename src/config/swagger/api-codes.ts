export const API_CODES = {
  SUCCESS: { http: 200, code: 'SUCCESS', description: '요청 성공', detail: '정상 처리' },
  // CREATED: { http: 201, code: 'CREATED', description: '생성 성공', detail: '리소스 생성 완료' },
  NO_CONTENT: { http: 204, code: 'NO_CONTENT', description: '콘텐츠 없음', detail: '삭제/처리 완료, 응답 본문 없음' },

  INVALID_REQUEST: { http: 400, code: 'INVALID_REQUEST', description: '요청 오류', detail: '필수값 누락/형식 오류/검증 실패' },
  UNAUTHORIZED: { http: 401, code: 'UNAUTHORIZED', description: '인증 필요', detail: '토큰 없음/만료/서명 오류' },
  FORBIDDEN: { http: 403, code: 'FORBIDDEN', description: '권한 없음', detail: '역할 불일치/접근 불가 리소스' },
  NOT_FOUND: { http: 404, code: 'NOT_FOUND', description: '대상 없음', detail: '리소스 없음 또는 접근 불가로 간주' },
  CONFLICT: { http: 409, code: 'CONFLICT', description: '충돌', detail: '중복 데이터/상태 충돌(예: 이미 처리됨)' },

  PAYLOAD_TOO_LARGE: { http: 413, code: 'PAYLOAD_TOO_LARGE', description: '파일 용량 초과', detail: '업로드 용량 제한 초과' },
  UNSUPPORTED_MEDIA_TYPE: { http: 415, code: 'UNSUPPORTED_MEDIA_TYPE', description: '미지원 형식', detail: '업로드/요청 콘텐츠 타입 미지원' },
  UNPROCESSABLE_ENTITY: { http: 422, code: 'UNPROCESSABLE_ENTITY', description: '처리 불가', detail: '비즈니스 규칙 위반(예: 상태 전이 불가)' },
  TOO_MANY_REQUESTS: { http: 429, code: 'TOO_MANY_REQUESTS', description: '요청 과다', detail: '레이트 리밋 초과' },

  INTERNAL_ERROR: { http: 500, code: 'INTERNAL_ERROR', description: '서버 오류', detail: '예기치 못한 오류' },
  BAD_GATEWAY: { http: 502, code: 'BAD_GATEWAY', description: '게이트웨이 오류', detail: '외부 시스템/PG 연동 오류' },
  SERVICE_UNAVAILABLE: { http: 503, code: 'SERVICE_UNAVAILABLE', description: '서비스 불가', detail: '점검/일시 장애' },
} as const;