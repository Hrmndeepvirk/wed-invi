import 'dart:async';
import 'package:get/get.dart';
import '../core/constants/wedding_data.dart';

class CountdownController extends GetxController {
  final days    = 0.obs;
  final hours   = 0.obs;
  final minutes = 0.obs;
  final seconds = 0.obs;

  Timer? _timer;

  @override
  void onInit() {
    super.onInit();
    _update();
    _timer = Timer.periodic(const Duration(seconds: 1), (_) => _update());
  }

  void _update() {
    final diff = WeddingConfig.weddingDate.difference(DateTime.now());
    if (diff.isNegative) return;
    days.value    = diff.inDays;
    hours.value   = diff.inHours.remainder(24);
    minutes.value = diff.inMinutes.remainder(60);
    seconds.value = diff.inSeconds.remainder(60);
  }

  @override
  void onClose() {
    _timer?.cancel();
    super.onClose();
  }
}
