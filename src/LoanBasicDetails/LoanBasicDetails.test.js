const sinon = require('sinon');
const { expect } = require('chai');
const loanController = require('../../controllers/loanBasicDetails');
const loanService = require('../../services/loanService');

describe('Loan Basic Details', () => {

  afterEach(() => sinon.restore());

  it('should return loan details', () => {
    const req = { params: { loanId: 1 } };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.spy()
    };

    sinon.stub(loanService, 'getLoan')
      .returns({ loanId: 1, amount: 100000 });

    loanController.getLoan(req, res);

    expect(res.status.calledWith(200)).to.be.true;
  });

  it('should handle service error', () => {
    const req = { params: { loanId: 1 } };
    const res = {
      status: sinon.stub().returnsThis(),
      send: sinon.spy()
    };

    sinon.stub(loanService, 'getLoan')
      .throws(new Error('DB error'));

    loanController.getLoan(req, res);

    expect(res.status.calledWith(400)).to.be.true;
  });

});