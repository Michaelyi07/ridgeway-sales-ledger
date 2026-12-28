# 数据字典 · sales.json
合成的户外零售业务，2026 年 3 月 31 日闭账快照。本地公历业务日，金额以人民币分计，全为正整数。按数组关联，不依赖排序。
- orders 每条是唯一订单行 line。order 是可重复订单号，同单同渠道 channel，item 为商品名，qty 为订购件数。ordered 下单日，paid 实收日，空表示未付。cents 为行签单价，已付时即行实收。
- packs 每条是单行包裹，parcel 唯一，line 外键，qty 发出件数，date 发出日。无包裹表示尚未发出。合计不超过订购量。
- returns 为已入账退款，refund 唯一，line 外键，date 退款日，cents 退款分。允许多次，不超过实收。
- 样本含 S01 跨月发齐、S02 多行与多次退款、S03 全退、S06 跨月支付、未付与待履约。