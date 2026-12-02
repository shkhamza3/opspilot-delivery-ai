# OpsPilot — Database Schema

## orders
| column                | type          | null? | why we need it |
|-----------------------|---------------|-------|----------------|
| id                    | uuid          | no    | unique order id |
| business_id           | uuid          | no    | which delivery company the order belongs to |
| customer_id           | uuid          | no    | who placed the order (details in `customers`) |
| restaurant_id         | uuid          | no    | which restaurant it's from (details in `restaurants`) |
| rider_id              | uuid          | yes   | who delivers it; empty until a rider is assigned |
| order_status          | enum: placed / accepted / picked_up / delivered / cancelled | no | where the order is now |
| payment_type          | enum: cash / card / wallet | no | how the customer pays |
| order_total           | numeric(10,2) | no    | total the customer pays, including the delivery fee |
| delivery_fee          | numeric(10,2) | no    | delivery part of the total |
| order_address         | text          | no    | full delivery address |
| delivery_area         | text          | no    | short area name, for grouping (e.g. cancellations by area) |
| placed_at             | timestamptz   | no    | when the customer ordered |
| estimated_delivery_at | timestamptz   | no    | delivery time promised to the customer; late = delivered_at > this |
| picked_at             | timestamptz   | yes   | when the rider picked up the food |
| delivered_at          | timestamptz   | yes   | when it was delivered |
| cancelled_at          | timestamptz   | yes   | when it was cancelled |
| cancellation_reason   | text          | yes   | why it was cancelled |
| cash_collected        | boolean       | no    | rider took cash for this order (cash on delivery) |
| cash_submitted        | boolean       | no    | rider handed that cash in to the company |

### Design notes
- Names and phone numbers live in `riders`, `customers`, `restaurants`; orders store only their ids (normalized, unlike our MongoDB design at Dastak).
- Money uses numeric, never float, to avoid rounding errors.
- Rider cash on hand = sum of order_total where cash_collected = true and cash_submitted = false.
- Trade-off: per-order cash flags can't show partial lump-sum deposits; a rider_deposits table can be added later.
- Products go in a separate `order_items` table (one row per product).