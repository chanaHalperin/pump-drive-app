from flask import Blueprint, jsonify, request

from middleware.auth_middleware import auth_required
from services.order import OrderService
from utils.logger import ERROR_LOGGER, INFO_LOGGER


Order_bp = Blueprint('orders', __name__, url_prefix='/api/orders')


@Order_bp.route('/', methods=['GET'])
@auth_required
def get_all_orders():
    orders = OrderService.get_all()
    if orders is None:
        ERROR_LOGGER.error('Failed to retrieve orders')
        return jsonify({'error': 'Failed to retrieve orders'}), 500
    INFO_LOGGER.info('Retrieved all orders successfully')
    return jsonify([o.to_dict() for o in orders]), 200


@Order_bp.route('/<int:order_id>', methods=['GET'])
@auth_required
def get_order(order_id):
    order = OrderService.get_by_id(order_id)
    if not order:
        ERROR_LOGGER.warning(f'Order with ID {order_id} not found')
        return jsonify({'error': 'Order not found'}), 404
    INFO_LOGGER.info(f'Retrieved order with ID {order_id}')
    return jsonify(order.to_dict()), 200


@Order_bp.route('/', methods=['POST'])
@auth_required
def create_order():
    order_data = request.json
    order = OrderService.create(order_data)
    if not order:
        ERROR_LOGGER.error(f'Failed to create order with data: {order_data}')
        return jsonify({'error': 'Failed to create order'}), 400
    INFO_LOGGER.info(f'Created order with ID {order.id}')
    return jsonify(order.to_dict()), 201


@Order_bp.route('/<int:order_id>', methods=['PUT'])
@auth_required
def update_order(order_id):
    order_data = request.json
    order = OrderService.update(order_id, order_data)
    if not order:
        ERROR_LOGGER.warning(f'Order with ID {order_id} not found or update failed')
        return jsonify({'error': 'Order not found or update failed'}), 404
    INFO_LOGGER.info(f'Updated order with ID {order_id}')
    return jsonify(order.to_dict()), 200


@Order_bp.route('/<int:order_id>', methods=['DELETE'])
@auth_required
def delete_order(order_id):
    success = OrderService.delete(order_id)
    if not success:
        ERROR_LOGGER.warning(f'Order with ID {order_id} not found or delete failed')
        return jsonify({'error': 'Order not found or delete failed'}), 404
    INFO_LOGGER.info(f'Deleted order with ID {order_id}')
    return jsonify({'message': 'Order deleted successfully'}), 200
