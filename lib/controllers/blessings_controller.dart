import 'dart:async';
import 'package:get/get.dart';
import '../core/constants/wedding_data.dart';

class BlessingsController extends GetxController {
  final currentIndex = 0.obs;
  Timer? _timer;

  Blessing get current => kBlessings[currentIndex.value];

  @override
  void onInit() {
    super.onInit();
    _timer = Timer.periodic(const Duration(seconds: 6), (_) {
      currentIndex.value = (currentIndex.value + 1) % kBlessings.length;
    });
  }

  void goTo(int index) => currentIndex.value = index;

  void next() {
    _timer?.cancel();
    currentIndex.value = (currentIndex.value + 1) % kBlessings.length;
    _restartTimer();
  }

  void prev() {
    _timer?.cancel();
    currentIndex.value = (currentIndex.value - 1 + kBlessings.length) % kBlessings.length;
    _restartTimer();
  }

  void _restartTimer() {
    _timer = Timer.periodic(const Duration(seconds: 6), (_) {
      currentIndex.value = (currentIndex.value + 1) % kBlessings.length;
    });
  }

  @override
  void onClose() {
    _timer?.cancel();
    super.onClose();
  }
}
