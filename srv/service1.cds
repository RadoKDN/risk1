using { apihub_sandbox } from './external/apihub_sandbox.cds';

using { RiskManagement as my } from '../db/schema.cds';

@path : '/service/RiskManagementMobileService'
service RiskManagementMobileService
{
    @cds.redirection.target
    entity Risks as
        projection on my.Risks
        {
            ID,
            title,
            prio,
            descr,
            impact,
            criticality,
            miti,
            supplier
        };

    @cds.redirection.target
    entity Mitigations as
        projection on my.Mitigations;

    @cds.redirection.target
    entity A_BusinessPartner as
        projection on apihub_sandbox.A_BusinessPartner
        {
            BusinessPartner,
            Customer,
            Supplier,
            BusinessPartnerCategory,
            BusinessPartnerFullName,
            BusinessPartnerIsBlocked
        };
}

annotate RiskManagementMobileService with @requires :
[
    'authenticated-user'
];
