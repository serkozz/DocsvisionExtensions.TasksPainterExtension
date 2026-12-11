import { $RequestManager, IRequestManager } from "@docsvision/webclient/System/$RequestManager";
import { RequestMethods } from "@docsvision/webclient/System/IRequestInfo";
import { urlStore } from "@docsvision/webclient/System/UrlStore";
import { serviceName } from "@docsvision/webclient/System/ServiceUtils";

export interface LabelDto {
    id: string,
    name: string,
    description: string,
    hexColor: string
}

export interface LabelsResponse {
    success: boolean,
    code: string,
    data: LabelDto[]
}

export interface LabelResponse {
    success: boolean,
    code: string,
    data: LabelDto
}

export const zeroedGuid = '00000000-0000-0000-0000-000000000000';

export class TasksPainterService {
    private readonly _rm: IRequestManager;

    constructor(requestManager: $RequestManager) {
        this._rm = requestManager.requestManager;
    }

    async getLabels(): Promise<LabelsResponse> {
        let url = urlStore.urlResolver.resolveUrl("GetLabels", "Labels");
        return JSON.parse((await this._rm.rawRequest(url, "", RequestMethods.Get)).responseText);
    }

    async addLabel(data: { cardId: string, labelId: string }): Promise<LabelResponse> {
        let url = urlStore.urlResolver.resolveUrl("AddLabel", "Labels");
        let json = JSON.stringify(data);
        return JSON.parse((await this._rm.rawRequest(url, json, RequestMethods.Post)).responseText);
    }

    async createLabel(data: LabelDto): Promise<LabelResponse> {
        let url = urlStore.urlResolver.resolveUrl("CreateLabel", "Labels");
        let json = JSON.stringify(data);
        return JSON.parse((await this._rm.rawRequest(url, json, RequestMethods.Post)).responseText) as LabelResponse;
    }

    async deleteAll(): Promise<LabelResponse> {
        let url = urlStore.urlResolver.resolveUrl("DeleteAll", "Labels");
        return JSON.parse((await this._rm.rawRequest(url, "", RequestMethods.Post)).responseText);
    }

    async deleteLabel(data: { cardId: string, labelId: string }): Promise<LabelResponse> {
        let url = urlStore.urlResolver.resolveUrl("DeleteLabel", "Labels");
        let json = JSON.stringify(data);
        return JSON.parse((await this._rm.rawRequest(url, json, RequestMethods.Post)).responseText);
    }

    async deleteProfileLabel(data: { labelId: string }): Promise<LabelResponse> {
        let url = urlStore.urlResolver.resolveUrl("Delete", "Labels");
        let json = JSON.stringify(data);
        return JSON.parse((await this._rm.rawRequest(url, json, RequestMethods.Post)).responseText);
    }

    async editLabel(data: { labelId: string, name?: string, description?: string, hexColor?: string }): Promise<LabelResponse> {
        let url = urlStore.urlResolver.resolveUrl("EditLabel", "Labels");
        let json = JSON.stringify(data);
        return JSON.parse((await this._rm.rawRequest(url, json, RequestMethods.Post)).responseText);
    }

    async getCardLabels(cardId: string): Promise<LabelsResponse> {
        let url = urlStore.urlResolver.resolveUrl("GetCardLabels", "Labels");
        return JSON.parse((await this._rm.rawRequest(url + "?cardId=" + cardId, "", RequestMethods.Get)).responseText);
    }

    async getCardsLabels(cardsIds: string[]): Promise<LabelsResponse> {
        let url = urlStore.urlResolver.resolveUrl("GetCardsLabels", "Labels");
        return JSON.parse((await this._rm.rawRequest(url, cardsIds, RequestMethods.Get)).responseText);
    }

    async test(): Promise<string> {
        let url = urlStore.urlResolver.resolveUrl("Test", "Labels");
        return (await this._rm.rawRequest(url, "", RequestMethods.Get)).responseText;
    }
}

export type $TasksPainterService = { tasksPainterService: TasksPainterService };
export const $TasksPainterService = serviceName((s: $TasksPainterService) => s.tasksPainterService);