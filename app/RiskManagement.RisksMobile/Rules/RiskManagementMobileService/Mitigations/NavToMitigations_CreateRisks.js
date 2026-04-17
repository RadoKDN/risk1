export default function NavToCreate(clientAPI) {
    if (clientAPI.getODataProvider('/RisksMobile/Services/RiskManagementMobileService.service').isDraftEnabled('Mitigations')) {
        return clientAPI.executeAction({
            'Name': '/RisksMobile/Actions/DraftEditEntity.action',
            'Properties': {
                'Target': {
                    'EntitySet': 'Mitigations'
                },
                'OnSuccess': '/RisksMobile/Actions/RiskManagementMobileService/Mitigations/NavToMitigations_CreateRisks.action'
            }
        });
    } else {
        return clientAPI.executeAction('/RisksMobile/Actions/RiskManagementMobileService/Mitigations/NavToMitigations_CreateRisks.action');
    }
}