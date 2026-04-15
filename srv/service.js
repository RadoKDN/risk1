const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {

  // Get the external service
  const bpService = await cds.connect.to('apihub_sandbox');

  // Intercept READ requests
  this.on('READ', 'A_BusinessPartner', async (req) => {
    return bpService.run(req.query);
  });

});
