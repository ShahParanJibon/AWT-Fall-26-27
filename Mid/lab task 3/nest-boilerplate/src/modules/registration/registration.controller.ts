
import { Body, Controller, Get, Post, Patch, Delete, Param } from "@nestjs/common";
import { RegistrationService } from "./registration.service";
import { CreateUserDto, UpdateUserDto } from "./dto/user.dto";

@Controller("users")
export class RegistrationController {

    constructor(
        private registrationService: RegistrationService
    ) {}

    @Get()
    getRegistrations() {
        return this.registrationService.getRegistrations();
    }

    @Get(":id")
    getRegistration(@Param("id") id: string) {
        return this.registrationService.getRegistration(id);
    }

    @Post("register")
    createRegistration(@Body() data: CreateUserDto) {
        return this.registrationService.createRegistration(data);
    }

    @Patch(":id")
    updateRegistration(
        @Param("id") id: string,
        @Body() data: UpdateUserDto
    ) {
        return this.registrationService.updateRegistration(id, data);
    }

    @Delete(":id")
    deleteRegistration(@Param("id") id: string) {
        return this.registrationService.deleteRegistration(id);
    }
}
