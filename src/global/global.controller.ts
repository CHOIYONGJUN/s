import { Controller, Get, HttpCode, HttpStatus } from "@nestjs/common";
import { RealIP } from "nestjs-real-ip";
import { handleSend, log } from "../config/log.tools.config";
import { ApiTags } from "@nestjs/swagger";
import { ApiStdResponses } from "../config/swagger/api-response.decorator";
import { nowDate } from "../common/functions/common";

@ApiTags('공통')
@Controller()
export class GlobalController {

    @Get('/clientIp')
    @HttpCode(HttpStatus.OK)
    @ApiStdResponses({
        summary: '클라이언트 IP 조회',
        description: '요청자의 실제 IP 주소를 반환합니다.',
        okDataSchema: { type: 'string', example: '203.0.113.10' },
        okExampleCode: 'SUCCESS',
        okExampleMessage: '요청 성공',
    })
    getClinetIp(@RealIP() ip: string) {
        let clientIp = ip 
        if (clientIp === '::1') {
            clientIp = '127.0.0.1'
        }        
        return handleSend(clientIp);
    }   


    @Get('/serverTime')
    @HttpCode(HttpStatus.OK)
    @ApiStdResponses({
        summary: '서버 현재 시간 조회',
        description: '서버 기준 현재 시간을 반환합니다.',
        okDataSchema: {
            type: 'string',
            example: '2026-01-05 17:42:10',
        },
        okExampleCode: 'SUCCESS',
        okExampleMessage: '요청 성공',
    })
    getSevertime() {
        return handleSend(nowDate())
    }

}