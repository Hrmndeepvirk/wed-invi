// Basic widget test for the wedding invitation app.

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:wed_invi/shared/widgets/luxury_button.dart';

void main() {
  testWidgets('LuxuryButton renders its label', (WidgetTester tester) async {
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: LuxuryButton(
            label: 'RSVP',
            onTap: () {},
          ),
        ),
      ),
    );

    expect(find.text('RSVP'), findsOneWidget);
  });
}
