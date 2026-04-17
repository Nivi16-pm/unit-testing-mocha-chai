const sinon = require('sinon');
const { expect } = require('chai');
const emiController = require('../../controllers/loanEmiDetails');
const emiService = require('../../services/loanEmiService');

describe('Loan EMI Details', () => {

  afterEach(() => sinon.restore());

  it('should return EMI details', () => {
    const req = { params: { loanId: 101 } };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.spy()
    };

    sinon.stub(emiService, 'getEmiDetails')
      .returns({ emi: 5000 });

    emiController.getEmi(req, res);

    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledOnce).to.be.true;
  });

  it('should handle missing loanId', () => {
    const req = { params: {} };
    const res = {
      status: sinon.stub().returnsThis(),
      send: sinon.spy()
    };

    sinon.stub(emiService, 'getEmiDetails')
      .throws(new Error('Loan ID required'));

    emiController.getEmi(req, res);

    expect(res.status.calledWith(400)).to.be.true;
  });

});