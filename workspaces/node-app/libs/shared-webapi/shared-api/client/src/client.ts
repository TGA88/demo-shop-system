
import { sendEmail } from '@shared-api-client/shop-api/command/send-email/send-email';
import { SendEmailRequest } from '@shared-api-client/shop-api/command/send-email/send-email.types';
import { InhHttpClient } from '@inh-lib/common';


export class ExmApiClient {

private inhClient: InhHttpClient;
    constructor(inhClient: InhHttpClient) {
        this.inhClient = inhClient;
      
    }

    sendEmail = async (input: SendEmailRequest):ReturnType<typeof sendEmail> => {
        return await sendEmail(input, this.inhClient);
    };
}
