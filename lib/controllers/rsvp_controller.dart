import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:get/get.dart';

enum AttendingStatus { yes, maybe, no }

class RsvpEntry {
  const RsvpEntry({
    required this.name,
    required this.attending,
    required this.guestCount,
    required this.mealPreference,
  });

  final String name, mealPreference;
  final AttendingStatus attending;
  final int guestCount;

  factory RsvpEntry.fromMap(Map<String, dynamic> d) {
    final a = switch (d['attending'] as String? ?? 'yes') {
      'maybe' => AttendingStatus.maybe,
      'no'    => AttendingStatus.no,
      _       => AttendingStatus.yes,
    };
    return RsvpEntry(
      name: d['name'] as String? ?? '',
      attending: a,
      guestCount: (d['guests'] as num?)?.toInt() ?? 1,
      mealPreference: d['mealPreference'] as String? ?? 'Vegetarian 🥦',
    );
  }
}

class RsvpController extends GetxController {
  final attending      = AttendingStatus.yes.obs;
  final guestCount     = 1.obs;
  final mealPreference = 'Vegetarian 🥦'.obs;
  final selectedEvents = <String>[].obs;
  final submitting     = false.obs;
  final submitted      = false.obs;

  final allRsvps = <RsvpEntry>[].obs;

  Future<void> submit({required String name}) async {
    if (name.isEmpty) return;
    submitting.value = true;

    final data = {
      'name': name,
      'attending': attending.value.name,
      'guests': guestCount.value,
      'mealPreference': mealPreference.value,
      'events': selectedEvents.toList(),
      'createdAt': FieldValue.serverTimestamp(),
    };

    try {
      await FirebaseFirestore.instance.collection('rsvp').add(data);
    } catch (_) {}

    submitting.value = false;
    submitted.value  = true;
  }

  void reset() {
    attending.value      = AttendingStatus.yes;
    guestCount.value     = 1;
    mealPreference.value = 'Vegetarian 🥦';
    selectedEvents.clear();
    submitted.value      = false;
  }

  Future<void> fetchAll() async {
    try {
      final snap = await FirebaseFirestore.instance
          .collection('rsvp')
          .orderBy('createdAt', descending: true)
          .get();
      allRsvps.value = snap.docs.map((d) => RsvpEntry.fromMap(d.data())).toList();
    } catch (_) {}
  }
}
