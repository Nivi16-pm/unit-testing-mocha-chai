const sinon = require('sinon');
const { expect } = require('chai');
const customerController = require('../../controllers/customer');
const customerService = require('../../services/customerService');

describe('Customer Component', () => {

  afterEach(() => sinon.restore());

  it('should return customer data', () => {
    const req = { params: { id: 1 } };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.spy()
    };

    sinon.stub(customerService, 'getCustomer')
      .returns({ id: 1, name: 'Abcd' });

    customerController.getCustomer(req, res);

    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledOnce).to.be.true;
  });

  it('should handle invalid id', () => {
    const req = { params: {} };
    const res = {
      status: sinon.stub().returnsThis(),
      send: sinon.spy()
    };

    sinon.stub(customerService, 'getCustomer')
      .throws(new Error('Invalid ID'));

    customerController.getCustomer(req, res);

    expect(res.status.calledWith(400)).to.be.true;
    expect(res.send.calledOnce).to.be.true;
  });

});