
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Registration } from "./entities/registration.entity";
import { CreateUserDto, UpdateUserDto } from "./dto/user.dto";

@Injectable()
export class RegistrationService {

    constructor(
        @InjectRepository(Registration)
        private registrationRepository: Repository<Registration>
    ) {}

    async getRegistrations() {
        return await this.registrationRepository.find();
    }

    async getRegistration(id: string) {
        return await this.registrationRepository.findOneBy({ id });
    }

    async createRegistration(data: CreateUserDto) {
        const registration = this.registrationRepository.create(data);
        const result = await this.registrationRepository.save(registration);

        return {
            message: "User registered successfully",
            user: {
                fullName: result.fullName,
                email: result.email,
                age: result.age,
                accountType: result.accountType
            }
        };
    }

    async updateRegistration(id: string, data: UpdateUserDto) {
        const registration = await this.registrationRepository.findOneBy({ id });

        if (!registration) {
            return "Registration not found";
        }

        Object.assign(registration, data);

        const result = await this.registrationRepository.save(registration);

        return {
            message: "Registration updated successfully",
            user: {
                fullName: result.fullName,
                email: result.email,
                age: result.age,
                accountType: result.accountType
            }
        };
    }

    async deleteRegistration(id: string) {
        const registration = await this.registrationRepository.findOneBy({ id });

        if (!registration) {
            return "Registration not found";
        }

        return await this.registrationRepository.remove(registration);
    }
}
