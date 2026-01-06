import { ApiBadGatewayResponse, ApiBadRequestResponse, ApiConflictResponse, ApiCreatedResponse, ApiExtraModels, ApiForbiddenResponse, ApiInternalServerErrorResponse, ApiNoContentResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiPayloadTooLargeResponse, ApiServiceUnavailableResponse, ApiTooManyRequestsResponse, ApiUnauthorizedResponse, ApiUnprocessableEntityResponse, ApiUnsupportedMediaTypeResponse, getSchemaPath } from "@nestjs/swagger";
import { ApiResponseDto } from "./ApiResponseDto";
import { applyDecorators } from "@nestjs/common";
import { ReferenceObject, SchemaObject } from "@nestjs/swagger/dist/interfaces/open-api-spec.interface";

type SchemaOrRef = SchemaObject | ReferenceObject;

function buildSchema(
  dataSchema?: SchemaObject,
  code?: string,
  message?: string,
): SchemaObject {
  // ✅ undefined를 절대 넣지 않기
  const props: Record<string, SchemaObject> = {};

  if (code) props.code = { type: 'string', example: code };
  if (message) props.message = { type: 'string', example: message };
  if (dataSchema) props.data = dataSchema;

  const allOf: SchemaOrRef[] = [
    { $ref: getSchemaPath(ApiResponseDto) } as ReferenceObject,
    { type: 'object', properties: props } as SchemaObject,
  ];

  return { allOf } as SchemaObject;
}



export function ApiStdResponses(options?: {
  summary?: string;
  description?: string;

  okDataSchema?: SchemaObject;
  okExampleCode?: string;
  okExampleMessage?: string;
}) {

  const okSchema = buildSchema(
    options?.okDataSchema,
    options?.okExampleCode,
    options?.okExampleMessage,
  );
  
  return applyDecorators(
    // ✅ Operation 정보
    ApiOperation({
      summary: options?.summary,
      description: options?.description,
    }),

    ApiExtraModels(ApiResponseDto),

    // 성공
    ApiOkResponse({ description: '200 SUCCESS - 요청 성공', schema: okSchema }),
    ApiCreatedResponse({ description: '201 CREATED - 생성 성공' }),
    ApiNoContentResponse({ description: '204 NO_CONTENT - 콘텐츠 없음' }),

    // 클라이언트 에러
    ApiBadRequestResponse({ description: '400 INVALID_REQUEST - 요청 오류' }),
    ApiUnauthorizedResponse({ description: '401 UNAUTHORIZED - 인증 필요' }),
    ApiForbiddenResponse({ description: '403 FORBIDDEN - 권한 없음' }),
    ApiNotFoundResponse({ description: '404 NOT_FOUND - 대상 없음' }),
    ApiConflictResponse({ description: '409 CONFLICT - 충돌' }),
    ApiPayloadTooLargeResponse({ description: '413 PAYLOAD_TOO_LARGE - 파일 용량 초과' }),
    ApiUnsupportedMediaTypeResponse({ description: '415 UNSUPPORTED_MEDIA_TYPE - 미지원 형식' }),
    ApiUnprocessableEntityResponse({ description: '422 UNPROCESSABLE_ENTITY - 처리 불가' }),
    ApiTooManyRequestsResponse({ description: '429 TOO_MANY_REQUESTS - 요청 과다' }),

    // 서버 에러
    ApiInternalServerErrorResponse({ description: '500 INTERNAL_ERROR - 서버 오류' }),
    ApiBadGatewayResponse({ description: '502 BAD_GATEWAY - 게이트웨이 오류' }),
    ApiServiceUnavailableResponse({ description: '503 SERVICE_UNAVAILABLE - 서비스 불가' }),
  );
}
