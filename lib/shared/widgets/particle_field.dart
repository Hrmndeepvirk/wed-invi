import 'dart:math';
import 'package:flutter/material.dart';

class _Particle {
  _Particle(Random rng, Size size) {
    reset(rng, size);
    y = rng.nextDouble() * size.height;
  }

  late double x, y, size, vx, vy, opacity, rotation, rotationSpeed;
  late Color color;

  static const _colors = [
    Color(0xFFC9A84C), Color(0xFFFFD97D), Color(0xFFFFD700),
    Color(0xFF8B6914), Color(0xFFB76E79), Color(0xFFF5E6C8),
  ];

  void reset(Random rng, Size s) {
    x             = rng.nextDouble() * s.width;
    y             = -10;
    size          = rng.nextDouble() * 1.8 + 0.5;
    vx            = (rng.nextDouble() - 0.5) * 0.4;
    vy            = rng.nextDouble() * 0.5 + 0.1;
    opacity       = rng.nextDouble() * 0.35 + 0.08;
    rotation      = rng.nextDouble() * pi * 2;
    rotationSpeed = (rng.nextDouble() - 0.5) * 0.03;
    color         = _colors[rng.nextInt(_colors.length)];
  }
}

class _ParticleFieldPainter extends CustomPainter {
  _ParticleFieldPainter(this.particles, this.rng);

  final List<_Particle> particles;
  final Random rng;

  @override
  void paint(Canvas canvas, Size size) {
    for (final p in particles) {
      p.x        += p.vx;
      p.y        += p.vy;
      p.rotation += p.rotationSpeed;

      if (p.y > size.height + 10) p.reset(rng, size);
      if (p.x < -10 || p.x > size.width + 10) p.reset(rng, size);

      final paint = Paint()
        ..color = p.color.withValues(alpha: p.opacity)
        ..style = PaintingStyle.fill;

      canvas.save();
      canvas.translate(p.x, p.y);
      canvas.rotate(p.rotation);

      canvas.drawCircle(Offset.zero, p.size, paint);

      if (p.size > 1.4) {
        final linePaint = Paint()
          ..color = p.color.withValues(alpha: p.opacity * 0.5)
          ..strokeWidth = p.size * 0.4
          ..strokeCap = StrokeCap.round;
        for (int i = 0; i < 4; i++) {
          final angle = i * pi / 2;
          canvas.drawLine(
            Offset.zero,
            Offset(cos(angle) * p.size * 3.5, sin(angle) * p.size * 3.5),
            linePaint,
          );
        }
      }
      canvas.restore();
    }
  }

  @override
  bool shouldRepaint(_) => true;
}

class ParticleField extends StatefulWidget {
  const ParticleField({super.key, this.count = 120, this.opacity = 1.0});
  final int count;
  final double opacity;

  @override
  State<ParticleField> createState() => _ParticleFieldState();
}

class _ParticleFieldState extends State<ParticleField>
    with SingleTickerProviderStateMixin {
  late final AnimationController _ctrl = AnimationController(
    vsync: this,
    duration: const Duration(seconds: 60),
  )..repeat();

  final _rng = Random();
  late List<_Particle> _particles;

  @override
  void initState() {
    super.initState();
    _particles = [];
  }

  void _init(Size size) {
    if (_particles.isEmpty) {
      _particles = List.generate(widget.count, (_) => _Particle(_rng, size));
    }
  }

  @override
  void dispose() {
    _ctrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return IgnorePointer(
      child: AnimatedBuilder(
        animation: _ctrl,
        builder: (ctx, _) => CustomPaint(
          painter: _ParticleFieldPainter(_particles, _rng),
          child: LayoutBuilder(builder: (_, constraints) {
            _init(Size(constraints.maxWidth, constraints.maxHeight));
            return const SizedBox.expand();
          }),
        ),
      ),
    );
  }
}
