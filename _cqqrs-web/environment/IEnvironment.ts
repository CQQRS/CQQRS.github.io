export interface IEnvironment {
	cqqApiRoot: string;
	reportApi: string;
	reportApiRoot: string;
	resourceApiRoot: string;
	reportSavePath: string;
	memberDirectoryPath: string;
	ragchewContributingEditors: string;

	mailchimp: {
		templateId: number,
		audienceId: string
	};

	theme: {
		environmentName: string
	}
}