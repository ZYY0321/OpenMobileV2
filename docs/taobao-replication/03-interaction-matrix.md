# taobao 交互可达性矩阵(生成视图)

> 由 `tools/gen_matrix_md.py` 从 spec 1.2.0 + 代码扫描生成,**手改无效**。
> 状态:✅ 代码中存在绑定 / ⬜ 未实现 / ❌ wontfix。
**总计**:✅ 147 / ⬜ 3 / ❌ 34


## chrome.tabbar — (P0)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 首页 Tab | tap | home.feed | `tabbar.home-open` | P0 | IMG_8690 | ✅ |
| 视频 Tab | tap | video.stub | `tabbar.video-open` | P2 | IMG_8690 | ✅ |
| 消息 Tab | tap | message.list | `tabbar.message-open` | P0 | IMG_8690 | ✅ |
| 购物车 Tab | tap | cart.main | `tabbar.cart-open` | P0 | IMG_8690 | ✅ |
| 我的淘宝 Tab | tap | mine.main | `tabbar.mine-open` | P0 | IMG_8690 | ✅ |

## home.feed — 首页(P0)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 搜索栏 | tap | search.landing | `home.search.open` | P0 | IMG_8690 | ✅ |
| 频道 Tab | tap | 切换 uiState(searchParam tab=) | `home.channelTab.select.target` | P1 | IMG_8690 | ✅ |
| 瀑布流商品卡 | tap | detail.main | `home.item-open` | P0 | IMG_8690 | ✅ |
| 金刚区图标 | tap | wontfix:无响应 | `—` | wontfix | IMG_8690 | ❌ |
| 消费券横幅「领250元」 | tap | coupons 入账,横幅消失 | `home.couponBanner.claim` | P1 | IMG_8690 | ✅ |
| 二楼入口条 | tap | home.heybox | `home.heybox-open` | P2 | IMG_8697 | ✅ |
| 搜索栏扫码图标 | tap | wontfix:依赖摄像头 OS API | `—` | wontfix | IMG_8690 | ❌ |
| 618三栏商品卡 | tap | detail.main | `home.item-open` | P1 | IMG_8690 | ✅ |

## home.heybox — 天猫小黑盒(二楼)(P2)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 返回 | back | home.feed | `system.back` | P2 | IMG_8696 | ✅ |

## search.landing — 搜索中间页(P0)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 输入框 | type | search.suggest | `search.input.type` | P0 | IMG_8700 | ✅ |
| 历史/猜你想搜词 | tap | search.result | `search.submit` | P0 | IMG_8699 | ✅ |
| 搜索按钮 | tap | search.result | `search.submit` | P0 | IMG_8699 | ✅ |
| 历史搜索-垃圾桶 | tap | 进入删除态:每个历史词出现 X | `search.history.deleteMode.toggle` | P1 | qa:Q3 | ✅ |
| 历史词的 X | tap | searchHistory 移除该词 | `search.history.item.delete` | P1 | qa:Q3 | ✅ |
| 返回 | back | home.feed | `system.back` | P0 | IMG_8699 | ✅ |
| 输入框相机(拍立淘) | tap | wontfix:依赖摄像头 | `—` | wontfix | IMG_8700 | ❌ |
| 淘宝热榜入口 | tap | wontfix:热榜页范围外 | `—` | wontfix | IMG_8699 | ❌ |

## search.suggest — 搜索联想(P0)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 联想词行 | tap | search.result | `search.submit` | P0 | IMG_8700 | ✅ |

## search.result — 搜索结果页(P0)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 排序项 | tap | 结果重排(searchParam sort=) | `searchResult.sort.select.option` | P0 | IMG_8701 | ✅ |
| 筛选按钮 | tap | 打开筛选抽屉(panel=filter) | `searchResult.filter.open` | P1 | IMG_8702 | ✅ |
| 筛选-确定 | tap | 应用筛选条件并关抽屉 | `searchResult.filter.apply` | P1 | IMG_8702 | ✅ |
| 筛选-清空选择 | tap | 清空已选条件 | `searchResult.filter.clear` | P1 | IMG_8702 | ✅ |
| 商品卡 | tap | detail.main | `searchResult.item-open` | P0 | IMG_8701 | ✅ |
| 品牌卡「进店」 | tap | shop.home | `searchResult.shop-open` | P1 | IMG_8701 | ✅ |
| 顶部搜索框(回显词) | tap | 返回搜索中间页改词 | `system.back` | P1 | IMG_8701 | ✅ |

## detail.main — 商品详情页(P0)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 加入购物车 | tap | 打开 SKU 面板(panel=sku&mode=cart) | `detail.sku.openForCart` | P0 | IMG_8705 | ✅ |
| 立即购买 | tap | 打开 SKU 面板(panel=sku&mode=buy) | `detail.sku.openForBuy` | P0 | IMG_8705 | ✅ |
| 评价区入口 | tap | 打开评价弹层(panel=reviews) | `detail.reviews.open` | P1 | IMG_8706 | ✅ |
| 店铺卡片/底栏店铺 | tap | shop.home | `detail.shop-open` | P0 | IMG_8705 | ✅ |
| 底栏客服 | tap | message.chat | `detail.chat-open` | P1 | IMG_8705 | ✅ |
| 收藏(底栏) | tap | favorites 增删,图标实心切换 | `detail.favorite.toggle` | P0 | IMG_8695 | ✅ |
| 返回 | back | (上一页) | `system.back` | P0 | IMG_8695 | ✅ |
| 顶部购物车图标(带角标) | tap | cart.main | `detail.cart-open` | P1 | IMG_8709 | ✅ |
| 顶部分享图标 | tap | wontfix:外部分享无真实后果 | `—` | wontfix | IMG_8709 | ❌ |
| 主图轮播(左右滑) | swipe-left | 切换 gallery 图片,角标 n/m 更新 | `—` | P1 | IMG_8695 | ⬜ |

## detail.skuPanel — SKU 选择面板(P0)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 规格 chip | tap | 选中规格,价格联动 | `sku.option.select.value` | P0 | IMG_8707 | ✅ |
| 数量 +/- | tap | 数量增减,受限购约束 | `sku.qty.change` | P0 | IMG_8707 | ✅ |
| 加入购物车(mode=cart) | tap | cart.items 新增/合并,关面板,toast,角标+1 | `sku.addToCart.confirm` | P0 | IMG_8707 | ✅ |
| 立即购买(mode=buy) | tap | order.confirm | `sku.buyNow.confirm` | P0 | qa:Q4 | ✅ |
| 遮罩/X | tap | 关闭面板(back) | `sku.panel.close` | P0 | IMG_8707 | ✅ |

## detail.reviewsPanel — 评价弹层(P1)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 标签 chip | tap | 评价列表过滤 | `reviews.filter.select.tag` | P1 | IMG_8706 | ✅ |
| X/遮罩 | tap | 关闭弹层 | `reviews.panel.close` | P1 | IMG_8706 | ✅ |
| AI总结有用/没用投票 | tap | wontfix:反馈无状态语义 | `—` | wontfix | IMG_8706 | ❌ |

## shop.home — 店铺页(P1)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 关注按钮 | tap | followedShops 增删,按钮变「已关注」 | `shop.follow.toggle` | P0 | IMG_8703 | ✅ |
| 店铺Tab | tap | 切换 tab searchParam | `shop.tab.select.target` | P1 | IMG_8703 | ✅ |
| 商品卡 | tap | detail.main | `shop.item-open` | P1 | IMG_8703 | ✅ |
| 右上更多 | tap | 打开 morePanel | `shop.more.open` | P2 | IMG_8712 | ✅ |
| 会员-立即加入 | tap | memberShops 增加 | `shop.member.join` | P2 | IMG_8711 | ✅ |
| 店内搜索框 | type | 按关键词过滤店内宝贝(切到宝贝Tab) | `shop.search.input` | P1 | IMG_8703 | ✅ |
| 更多面板11个入口 | tap | wontfix:演示入口,toast 反馈 | `—` | wontfix | IMG_8712 | ❌ |

## cart.main — 购物车(P0)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 商品勾选框 | tap | selected 集合增删,合计重算 | `cart.item.select.toggle` | P0 | IMG_8719 | ✅ |
| 店铺勾选框 | tap | 该店全选/取消 | `cart.shop.select.toggle` | P1 | IMG_8719 | ✅ |
| 全选 | tap | 全部勾选/取消 | `cart.selectAll.toggle` | P0 | IMG_8698 | ✅ |
| 数量步进器 | tap | 数量增减,合计重算 | `cart.item.qty.change` | P0 | IMG_8698 | ✅ |
| 结算按钮 | tap | order.confirm | `cart.checkout.open` | P0 | IMG_8724 | ✅ |
| 管理 | tap | 进入/退出管理模式 | `cart.manage.toggle` | P1 | IMG_8722 | ✅ |
| 管理-删除 | tap | 选中项从 cart.items 移除 | `cart.item.delete` | P0 | IMG_8722 | ✅ |
| 管理-移入收藏 | tap | 移出购物车,favorites 增加 | `cart.item.moveToFavorites` | P1 | IMG_8722 | ✅ |
| 管理-分享 | tap | 打开分享弹层(panel=share) | `cart.share.open` | P2 | IMG_8723 | ✅ |
| 商品行 | tap | detail.main | `cart.item-open` | P1 | qa:Q5 | ✅ |
| 商品行左滑 | swipe-left | 露出按钮组:更多/移入收藏/加入分组/找同款/删除 | `cart.item.swipeActions` | P1 | qa:Q6 | ✅ |
| 左滑-删除 | tap | cart.items 移除该项 | `cart.item.swipe.delete` | P1 | qa:Q6 | ✅ |
| 左滑-移入收藏 | tap | 移出购物车,favorites 增加 | `cart.item.swipe.moveToFavorites` | P1 | qa:Q6 | ✅ |
| 左滑-加入分组/找同款/更多 | tap | P2:toast 或浅实现 | `—` | P2 | qa:Q6 | ⬜ |
| 商品行「明细」 | tap | 打开价格走势弹层(panel=price) | `cart.pricePanel.open` | P2 | qa:Q7 | ✅ |
| 顶栏搜索图标 | tap | 展开购物车内搜索输入框 | `cart.search.open` | P1 | IMG_8698 | ✅ |
| 搜索输入框 | type | 按关键词过滤购物车商品 | `cart.search.input` | P1 | IMG_8698 | ✅ |
| 顶栏「对比」 | tap | wontfix:对比功能范围外 | `—` | wontfix | IMG_8698 | ❌ |
| 筛选条chips | tap | wontfix:列表过滤装饰,P2范围外 | `—` | wontfix | IMG_8698 | ❌ |
| 失效商品「重选」 | tap | wontfix:缺货SKU重选语义复杂,本轮不做 | `—` | wontfix | IMG_8698 | ❌ |

## cart.sharePanel — 购物车分享弹层(P2)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 渠道按钮 | tap | wontfix:外部分享无真实后果,toast 提示 | `—` | wontfix | IMG_8723 | ❌ |
| 取消/遮罩 | tap | 关闭 | `cart.share.close` | P2 | IMG_8723 | ✅ |

## cart.pricePanel — 价格走势弹层(P2)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 提醒我 | tap | priceAlerts 增加,按钮变已设置 | `cart.priceAlert.set` | P2 | IMG_8720 | ✅ |

## order.confirm — 确认订单(P0)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 地址卡 | tap | address.list | `orderConfirm.address.change` | P0 | IMG_8725 | ✅ |
| 支付方式单选 | tap | payMethod 切换 | `orderConfirm.payMethod.select.option` | P1 | IMG_8726 | ✅ |
| 立即支付 | tap | 打开支付密码弹层(panel=pay) | `orderConfirm.pay.open` | P0 | IMG_8725 | ✅ |
| 备注 | tap | 备注输入(订单字段) | `orderConfirm.note.edit` | P2 | IMG_8725 | ✅ |
| 返回 | back | (上一页) | `system.back` | P0 | IMG_8725 | ✅ |
| 买给自己/送给朋友Tab | tap | wontfix:送礼链路范围外 | `—` | wontfix | IMG_8725 | ❌ |
| 顺手买「换一换」 | tap | wontfix:推荐轮换无状态语义 | `—` | wontfix | IMG_8725 | ❌ |
| 省钱卡价按钮 | tap | wontfix:省钱卡业务范围外 | `—` | wontfix | IMG_8725 | ❌ |

## order.payPanel — 支付密码弹层(模拟)(P0)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 数字键 | tap | 密码格填充;满6位→订单创建(状态待发货),清空购物车选中项,跳支付成功页 | `pay.password.input` | P0 | IMG_8746 | ✅ |
| 支付渠道 | tap | 渠道选中切换 | `pay.channel.select.option` | P2 | IMG_8746 | ✅ |
| X | tap | 关闭弹层,订单留在待付款 | `pay.panel.close` | P0 | IMG_8746 | ✅ |

## order.paySuccess — 支付成功页(P1)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 查看订单 | tap | orders.detail | `paySuccess.order-open` | P1 | inferred | ✅ |
| 返回首页 | tap | home.feed | `paySuccess.home-open` | P1 | inferred | ✅ |

## orders.list — 我的订单(P0)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 状态 Tab | tap | 列表过滤(searchParam tab=) | `orders.tab.select.target` | P0 | IMG_8730 | ✅ |
| 订单卡 | tap | orders.detail | `orders.detail-open` | P0 | IMG_8730 | ✅ |
| 确认收货 | tap | 打开确认收货弹层 | `orders.confirmReceipt.open` | P0 | IMG_8742 | ✅ |
| 弹层-确认收货 | tap | 订单状态→交易成功(待评价) | `orders.confirmReceipt.confirm` | P0 | IMG_8742 | ✅ |
| 查看物流 | tap | orders.logistics | `orders.logistics-open` | P1 | IMG_8730 | ✅ |
| 延长收货 | tap | 自动确认时间+3天,toast | `orders.receipt.extend` | P2 | IMG_8730 | ✅ |
| 退款条目-删除记录 | tap | refunds 移除该条 | `orders.refund.deleteRecord` | P2 | IMG_8741 | ✅ |
| 顶部搜索订单框 | type | 按商品标题关键词过滤订单 | `orders.search.input` | P1 | IMG_8728 | ✅ |
| AI助手入口 | tap | wontfix:由消息Tab会话覆盖 | `—` | wontfix | IMG_8728 | ❌ |
| 筛选/管理图标 | tap | wontfix:批量管理范围外 | `—` | wontfix | IMG_8728 | ❌ |
| 退款条目钱款去向/联系商家 | tap | wontfix:信息性提示,toast 反馈 | `—` | wontfix | IMG_8741 | ❌ |

## orders.detail — 订单详情(P0)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 继续付款 | tap | 打开支付密码弹层 | `orderDetail.pay.open` | P0 | IMG_8747 | ✅ |
| 申请售后 | tap | 打开售后类型弹层(panel=refundType) | `orderDetail.refund.open` | P0 | IMG_8737 | ✅ |
| 确认收货 | tap | 确认收货弹层→状态流转 | `orderDetail.receipt.confirm` | P0 | IMG_8737 | ✅ |
| 查看物流 | tap | orders.logistics | `orders.logistics-open` | P1 | IMG_8737 | ✅ |
| 订单编号-复制 | tap | 写入 OS 剪贴板,toast | `orderDetail.orderNo.copy` | P1 | IMG_8738 | ✅ |
| 再买一单 | tap | 商品加入购物车并跳购物车 | `orderDetail.order.buyAgain` | P1 | IMG_8739 | ✅ |
| 服务保障-查看更多 | tap | 服务保障弹层 | `orderDetail.service.open` | P2 | IMG_8740 | ✅ |
| 交易快照行 | tap | wontfix:快照页范围外 | `—` | wontfix | IMG_8738 | ❌ |
| 待付款单地址修改 | tap | wontfix:下单后改址链路本轮不做 | `—` | wontfix | IMG_8747 | ❌ |

## orders.logistics — 物流详情(P1)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 返回 | back | orders.detail | `system.back` | P1 | IMG_8738 | ✅ |

## orders.refundTypePanel — 选择售后类型弹层(P0)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 类型单选 | tap | refundType 选中 | `refund.type.select.option` | P0 | IMG_8743 | ✅ |
| 下一步 | tap | orders.refundForm | `refund.form-open` | P0 | IMG_8743 | ✅ |

## orders.refundForm — 退款申请表单(P0)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 原因选择 | tap | reason 选中(必填) | `refund.reason.select.option` | P0 | qa:Q2 | ✅ |
| 提交 | tap | refunds 新增(状态:处理中→模拟秒批为退款成功),订单移入退款/售后 | `refund.form.submit` | P0 | qa:Q2 | ✅ |

## orders.reviewCenter — 评价中心(P1)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 去评价 | tap | orders.reviewWrite | `reviewCenter.write-open` | P1 | IMG_8729 | ✅ |
| 状态Tab(待评价/可追评/已评价) | tap | 切换列表(已评价读 myReviews) | `reviewCenter.tab.select.target` | P1 | IMG_8729 | ✅ |
| 问答Tab/差中好评快捷 | tap | wontfix:问答模块范围外(点击有 toast 反馈) | `—` | wontfix | IMG_8729 | ❌ |

## orders.reviewWrite — 评价填写(P1)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 标签 chip | tap | 文字框追加标签词 | `review.tag.append` | P2 | IMG_8745 | ✅ |
| 发布 | tap | reviews 新增,订单移入已评价 | `review.form.submit` | P1 | IMG_8745 | ✅ |
| 图/视频上传 | tap | wontfix:依赖相册 OS API | `—` | wontfix | IMG_8745 | ❌ |

## mine.main — 我的淘宝(P0)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 我的订单-全部 | tap | orders.list | `mine.orders-open` | P0 | IMG_8727 | ✅ |
| 订单状态入口 | tap | orders.list | `mine.orders-open` | P0 | IMG_8727 | ✅ |
| 待评价入口 | tap | orders.reviewCenter | `mine.reviewCenter-open` | P1 | IMG_8729 | ✅ |
| 设置 | tap | settings.main | `mine.settings-open` | P0 | IMG_8736 | ✅ |
| 收藏格 | tap | mine.favorites | `mine.favorites-open` | P1 | IMG_8748 | ✅ |
| 足迹格 | tap | mine.footprints | `mine.footprints-open` | P1 | IMG_8749 | ✅ |
| 优惠券格 | tap | mine.coupons | `mine.coupons-open` | P1 | IMG_8731 | ✅ |
| 地址入口 | tap | address.list | `mine.address-open` | P0 | IMG_8733 | ✅ |
| 官方客服 | tap | message.chat(AI助手) | `message.chat-open` | P1 | IMG_8727 | ✅ |
| 头像/昵称区 | tap | wontfix:个人资料页范围外 | `—` | wontfix | IMG_8727 | ❌ |
| 会员中心卡/88VIP | tap | wontfix:会员体系范围外 | `—` | wontfix | IMG_8727 | ❌ |
| 天猫积分/充值金格 | tap | wontfix:资产子页范围外 | `—` | wontfix | IMG_8727 | ❌ |
| 应用宫格(小游戏) | tap | wontfix:范围外(scope.wontfix) | `—` | wontfix | IMG_8727 | ❌ |
| 领券中心券卡「领取」 | tap | coupons+1(按标题幂等),按钮变已领取 | `mine.couponCenter.claim` | P1 | IMG_8727 | ✅ |
| 快递格 | tap | orders.list(tab=shipped) | `mine.orders-open` | P1 | IMG_8727 | ✅ |
| 关注店铺格 | tap | mine.followShops | `mine.followShops-open` | P1 | IMG_8727 | ✅ |

## mine.coupons — 我的权益(券)(P1)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 分类 Tab | tap | 券列表过滤 | `coupons.filter.select.scope` | P1 | IMG_8731 | ✅ |
| 使用按钮 | tap | search.result | `coupons.use-open` | P2 | qa:Q8 | ✅ |
| 资产Tab(红包/卡/充值金) | tap | wontfix:静态展示 | `—` | wontfix | IMG_8731 | ❌ |

## mine.favorites — 我的收藏(P1)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 收藏卡 | tap | detail.main | `favorites.item-open` | P1 | IMG_8748 | ✅ |
| 收藏卡长按 | long-press | 弹出操作菜单(含取消收藏) | `favorites.item.menu.open` | P1 | qa:Q9 | ✅ |
| 收藏卡左滑 | swipe-left | 露出操作按钮(含取消收藏)——与长按等效 | `favorites.item.swipeActions` | P2 | qa:Q9 | ✅ |
| 取消收藏(菜单/左滑内) | tap | favorites 移除该项 | `favorites.item.remove` | P1 | qa:Q9 | ✅ |
| 管理按钮 | tap | 编辑态:卡片出现取消收藏按钮 | `favorites.manage.toggle` | P1 | IMG_8748 | ✅ |
| 降价提醒chip | tap | priceAlerts+=itemId | `favorites.priceAlert.set` | P2 | IMG_8748 | ✅ |
| 找相似 | tap | 已按铁律③从 UI 移除(做错不如不做) | `—` | wontfix | IMG_8748 | ❌ |

## mine.footprints — 我的足迹(P1)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 足迹卡 | tap | detail.main | `footprints.item-open` | P1 | IMG_8749 | ✅ |
| 管理/筛选/类型Tab | tap | wontfix:批量与筛选范围外 | `—` | wontfix | IMG_8749 | ❌ |

## address.list — 收货地址(P0)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 新增地址 | tap | address.edit | `address.new-open` | P0 | IMG_8733 | ✅ |
| 编辑笔 | tap | address.edit | `address.edit-open` | P0 | IMG_8733 | ✅ |
| 管理 | tap | 进入/退出管理模式 | `address.manage.toggle` | P0 | qa:Q11 | ✅ |
| 管理态-默认地址勾选框 | tap | isDefault 切换(全局唯一) | `address.default.set` | P0 | qa:Q11 | ✅ |
| 地址行(select 模式) | tap | 弹确认对话框 | `address.select.confirmDialog.open` | P0 | qa:Q10 | ✅ |
| 确认对话框-确定 | tap | order.confirm | `address.select.confirm` | P0 | qa:Q10 | ✅ |
| 顶栏搜索图标 | tap | wontfix:地址条数少,搜索价值低 | `—` | wontfix | IMG_8733 | ❌ |

## address.edit — 新增/编辑地址(P0)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 所在地区 | tap | 省市区选择器弹层 | `address.region.open` | P0 | IMG_8734 | ✅ |
| 标签 chip | tap | tag 单选 | `address.tag.select.option` | P1 | IMG_8734 | ✅ |
| 保存地址 | tap | address.list | `address.save` | P0 | IMG_8734 | ✅ |
| 定位卡「使用」 | tap | 采用定位地址填充表单 | `address.locate.use` | P2 | IMG_8734 | ✅ |
| 导入已有地址 | tap | wontfix:导入语义与编辑重复 | `—` | wontfix | IMG_8734 | ❌ |

## message.list — 消息(P0)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 店铺会话行 | tap | message.chat | `message.chat-open` | P0 | IMG_8744 | ✅ |
| 活动优惠行 | tap | message.activity | `message.activity-open` | P2 | IMG_8718 | ✅ |
| 搜索图标 | tap | message.search | `message.search-open` | P2 | IMG_8714 | ✅ |
| +菜单-消息设置 | tap | message.settings | `message.settings-open` | P2 | IMG_8716 | ✅ |
| +菜单-添加好友 | tap | message.contacts | `message.contacts-open` | P2 | IMG_8715 | ✅ |
| 会话行左滑 | swipe-left | 露出按钮组:设置/置顶/删除 | `message.item.swipeActions` | P2 | qa:Q12 | ✅ |
| 左滑-置顶 | tap | 会话 isSticky 切换,列表重排 | `message.item.sticky.toggle` | P2 | qa:Q12 | ✅ |
| 左滑-删除 | tap | 会话从列表移除 | `message.item.delete` | P2 | qa:Q12 | ✅ |
| 清除未读 | tap | 全部会话未读清零 | `message.unread.clearAll` | P1 | IMG_8716 | ✅ |
| +菜单发起群聊/批量删除/营销管理 | tap | wontfix:群聊与批量管理范围外 | `—` | wontfix | IMG_8716 | ❌ |

## message.chat — 店铺客服会话(P0)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 输入+发送 | type+tap | chat.messages 新增用户消息;机器人回复脚本化 | `chat.message.send` | P0 | IMG_8744 | ✅ |
| 地址卡-确认 | tap | 卡片置灰+回执消息 | `chat.addressCard.confirm` | P1 | IMG_8744 | ✅ |
| 商品浮卡-发送 | tap | 消息流新增商品卡消息 | `chat.itemCard.send` | P1 | IMG_8744 | ✅ |
| 地址卡修改地址 | tap | wontfix:会话内改址链路本轮不做 | `—` | wontfix | IMG_8744 | ❌ |
| 语音/表情/+面板 | tap | wontfix:多媒体输入范围外 | `—` | wontfix | IMG_8744 | ❌ |

## message.aiChat — 千问 AI 购物助手(P2)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 输入+发送 | type+tap | 脚本化固定回复(不接真模型) | `aiChat.message.send` | P2 | IMG_8713 | ✅ |

## message.search — 搜索聊天记录(P2)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 搜索框 | type | 会话内容过滤(轻实现) | `messageSearch.query.input` | P2 | IMG_8714 | ✅ |

## message.settings — 消息设置(P2)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 分类行 | tap | 接收偏好切换(轻实现) | `messageSettings.pref.toggle` | P2 | IMG_8717 | ✅ |

## settings.main — 设置(P1)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 收货地址 | tap | address.list | `settings.address-open` | P0 | IMG_8736 | ✅ |
| 其余设置行 | tap | P2 stub 页或 wontfix | `—` | P2 | IMG_8736 | ⬜ |
| 退出登录 | tap | wontfix:无登录体系 | `—` | wontfix | IMG_8736 | ❌ |

## mine.followShops — 关注店铺(P1)

| 元素 | 手势 | 效果 | ID | P | 来源 | 状态 |
|------|------|------|----|---|------|------|
| 店铺行 | tap | shop.home | `followShops.shop-open` | P1 | inferred | ✅ |
