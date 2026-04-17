const sinon = require('sinon');
const { expect } = require('chai');
const userController = require('../controllers/userController');
const userService = require('../services/userService');

describe('User Controller', () => {

  afterEach(() => {
    sinon.restore();
  });

  it('should return 200 and user data', () => {
    const req = { params: { id: 1 } };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.spy()
    };

    sinon.stub(userService, 'getUser').returns({ id: 1 });

    userController.getUser(req, res);

    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledOnce).to.be.true;
  });

  it('should return 400 on error', () => {
    const req = { params: {} };
    const res = {
      status: sinon.stub().returnsThis(),
      send: sinon.spy()
    };

    sinon.stub(userService, 'getUser').throws(new Error("Invalid"));

    userController.getUser(req, res);

    expect(res.status.calledWith(400)).to.be.true;
    expect(res.send.calledOnce).to.be.true;
  });

  // ✅ ADD HERE
  it('should handle empty response', () => {
    const req = { params: { id: 1 } };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.spy()
    };

    sinon.stub(userService, 'getUser').returns(null);

    userController.getUser(req, res);

    expect(res.status.calledWith(200)).to.be.true;
  });

});